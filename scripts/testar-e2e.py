# Teste de ponta a ponta do site CT Design (rode com o servidor no ar).
import sys, urllib.parse
from playwright.sync_api import sync_playwright, expect

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
falhas = []
def checar(cond, msg):
    print(("OK   " if cond else "FALHA ") + msg)
    if not cond: falhas.append(msg)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    erros, csp = [], []
    pg.on("console", lambda m: (csp if "Content Security Policy" in m.text else erros).append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.add_init_script("window.__xss = 0")
    pg.goto(URL, wait_until="networkidle")

    # Navegação
    checar(pg.locator("h1").count() == 1, "um único h1")
    pg.get_by_role("link", name="Montar minha arte").click()
    pg.wait_for_timeout(600)
    checar(pg.evaluate("location.hash") == "#monte", "botão do hero leva ao construtor")

    # Construtor: entrada maliciosa
    form = pg.locator("#monte form")
    payload = '<img src=x onerror="window.__xss=1">'
    form.get_by_label("Seu time").fill(payload + "\u202Eabc")
    form.get_by_label("Adversário").fill("EC Mirante")
    form.get_by_label("Seu nome").fill("Ana\u0000 Lima")
    form.get_by_label("Observações").fill("linha 1\n\n\n\nlinha 2 " + "x" * 400)
    form.get_by_label("Data do jogo ou prazo").fill("2027-03-14")
    pg.wait_for_timeout(400)
    checar(pg.evaluate("window.__xss") == 0, "payload XSS não executa")
    checar(pg.locator(".construtor-previa img[src='x']").count() == 0, "payload vira texto, não HTML")
    checar(len(form.get_by_label("Observações").input_value()) <= 280, "observações limitadas a 280 caracteres")
    checar("DOM 14/03" in pg.locator(".construtor-previa").inner_text(), "prévia mostra a data formatada")

    # Resultado com placar
    form.locator("label.opcao", has=pg.locator("input[value=resultado]")).click()
    form.get_by_label("Gols do seu time").fill("3a")
    form.get_by_label("Gols do adversário").fill("1")
    pg.wait_for_timeout(300)
    checar(form.get_by_label("Gols do seu time").input_value() == "3", "placar aceita só números")
    checar("Fim de jogo" in pg.locator(".construtor-previa").inner_text(), "prévia troca para resultado")

    link = form.get_by_role("link", name="Enviar pedido no WhatsApp")
    href = link.get_attribute("href")
    checar(href.startswith("https://wa.me/5511981470183?text="), "link aponta para o WhatsApp do Caio")
    checar(link.get_attribute("rel") == "noopener noreferrer" and link.get_attribute("target") == "_blank", "link abre em nova aba com noopener")
    msg = urllib.parse.unquote(href.split("text=", 1)[1])
    print("---- mensagem ----\n" + msg + "\n------------------")
    checar("\u202E" not in msg and "\u0000" not in msg, "caracteres de controle e bidi removidos")
    checar("*Placar:* 3 x 1" in msg and "14/03/2027" in msg and "Arte avulsa" in msg, "mensagem tem produto, placar e data")
    checar("\n\n\n" not in msg, "quebras de linha em excesso colapsadas")

    # Clique: abre nova aba (bloqueada) e mostra confirmação Lottie
    pg.route("https://wa.me/**", lambda r: r.abort())
    with pg.context.expect_page() as nova:
        link.click()
    nova.value.close()
    pg.wait_for_timeout(1200)
    checar(pg.locator(".lottie-ok svg").count() == 1, "animação de confirmação aparece")

    # Formato story
    form.locator("label.opcao", has=pg.locator("input[value=story]")).click()
    pg.wait_for_timeout(300)
    checar(pg.locator(".construtor-previa .flyer--story").count() == 1, "prévia muda para story 9:16")
    caixa = pg.locator(".construtor-previa .flyer").bounding_box()
    checar(abs(caixa["height"] / caixa["width"] - 16 / 9) < 0.02, "prévia do story tem proporção 9:16")
    h2 = form.get_by_role("link", name="Enviar pedido no WhatsApp").get_attribute("href")
    checar("Story (1080 × 1920)" in urllib.parse.unquote(h2), "mensagem informa formato story 1080×1920")

    # Plano muda total e esconde tipo de arte
    form.locator("label.opcao", has=pg.locator("input[value=plano-completo]")).click()
    checar("950,00" in form.locator(".form-total").inner_text(), "total atualiza para o Plano Completo")
    checar(form.get_by_text("Qual arte?").count() == 0, "pergunta do tipo some em planos")

    # Galeria filtra
    pg.get_by_role("button", name="Futsal").click()
    pg.wait_for_timeout(300)
    legendas = pg.locator(".galeria figcaption").all_inner_texts()
    checar(len(legendas) >= 3 and all(l.startswith(("Futsal", "Story")) for l in legendas), f"filtro Futsal ({len(legendas)} artes)")
    pg.get_by_role("button", name="Stories").click()
    pg.wait_for_timeout(300)
    st = pg.locator(".galeria figcaption").all_inner_texts()
    checar(len(st) == 3 and all("1080 × 1920" in l for l in st), "filtro Stories mostra 3 stories 1080×1920")
    checar(pg.get_by_role("button", name="Stories").get_attribute("aria-pressed") == "true", "filtro marca aria-pressed")

    # Links de produto
    for nome, trecho in [("Pedir uma arte", "Arte avulsa"), ("Pedir o pacote", "Pacote por jogo"), ("Assinar o Plano Básico", "Plano Básico")]:
        h = pg.get_by_role("link", name=nome).first.get_attribute("href")
        checar(trecho in urllib.parse.unquote(h), f"'{nome}' leva a mensagem com '{trecho}'")

    # Principais clientes
    parc = pg.locator("#parceiros").inner_text()
    for nome in ("Barcelapa FC", "CAAB FC", "Inferno Vermelho", "GG Cup 2026"):
        checar(nome in parc, f"cliente {nome} na seção de parceiros")
    for ig in ("barcelapa", "caab_fc", "inferno.vermelho", "ggcup_2026"):
        checar(pg.locator(f"#parceiros a[href='https://www.instagram.com/{ig}/']").count() == 1, f"link do Instagram @{ig}")
    checar(pg.locator("#parceiros .parceiro-artes img").count() == 9, "9 artes reais dos clientes")
    pg.locator(".parceiros-escudo", has_text="Inferno Vermelho").click()
    pg.wait_for_timeout(800)
    checar(pg.evaluate("location.hash") == "#cliente-inferno-vermelho", "escudo leva ao painel do cliente")

    # FAQ
    d = pg.locator("details.duvida").nth(1)
    d.locator("summary").click()
    checar(d.get_attribute("open") is not None, "FAQ abre ao clicar")

    # Rodapé
    rod = pg.locator("footer").inner_text()
    checar("DEV.SIGOLI" in rod, "assinatura DEV.SIGOLI no rodapé")
    checar("@toledo.design10" in rod, "Instagram no rodapé")

    # Teclado: primeiro Tab vai para "Pular para o conteúdo"
    pg.goto(URL, wait_until="networkidle")
    pg.keyboard.press("Tab")
    checar(pg.evaluate("document.activeElement.textContent") == "Pular para o conteúdo", "link de pular conteúdo é o primeiro foco")

    # Páginas legais
    for rota in ("/privacidade", "/termos"):
        pg.goto(URL + rota, wait_until="networkidle")
        checar(pg.locator("h1").count() == 1, f"{rota} carrega com h1")

    # Sem JavaScript: conteúdo continua visível
    ctx = b.new_context(java_script_enabled=False)
    sj = ctx.new_page(); sj.goto(URL)
    checar(sj.locator("#precos").is_visible() and "R$" in sj.locator("#precos").inner_text(), "sem JS os preços aparecem")
    checar(sj.locator("#monte a[href^='https://wa.me/']").count() == 1, "sem JS o botão do WhatsApp existe")
    ctx.close()

    checar(not csp, f"nenhuma violação de CSP {csp[:2]}")
    checar(not erros, f"nenhum erro no console {erros[:2]}")
    b.close()

print(f"\n{len(falhas)} falha(s)")
sys.exit(1 if falhas else 0)
