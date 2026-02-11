const {Builder, By, Key, until} = require('selenium-webdriver');

async function iniciarTestes(){
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        console.log("Iniciando testes automatizados...");
        await driver.get('https://online.sp.senai.br/');
        await driver.manage() .window().maximize();
        try {
            let botaoCookie = await driver.wait(until.elementLocated (By.css('d-bar-button, #btn-aceite-cookies')), 5000);
            await botaoCookie.click();
            console.log("--> Sucesso: Banner de cookies fechado.");
            await driver.sleep(1000);
        }catch (erro) {
            console.log("--> Aviso: O banner de cookies não apareceu. Segue o jogo.");
        }
        console.log("\n=== Iniciando Teste 02: Busca de Cursos ===");
        let campoBusca = await driver.wait(until.elementLocated(By.id('pesquisa')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);" , campoBusca);
        await campoBusca.sendKeys('Excel', Key.RETURN);
        await driver.wait(until.urlContains('pesquisa'), 5000);
        console.log("--> Sucesso: Pesquisa realizada e página de resultados de busca carregada.");
        await driver.get('https://online.sp.senai.br/');
        console.log("\\n=== Iniciando Teste 03: Menu Unidades ===");
        let linkUnidades = await driver.wait(until.elementLocated(By.linkText('Unidades')), 5000);
        linkUnidades.click();
        await driver.sleep(2000);
        console.log("--> Sucesso: Página de Umnidades acessada.");
        await driver.navigate() .back();
        ConsoleLogEntry.log("\n=== Iniciando Teste 04: Carregamento do Rodapé ===");
        let rodape = await driver.wait(until.elementLocated(By.id('rodape')), 5000);
        await driver.executeScript("arguments[0].scrollIntoView(true);",rodape);
        console.log("--> Sucesso: Rodapé carregado e visível.");
        await driver.sleep(2000);
        console.log("\n=== Inciando Teste 05: Validação do Link da Home ===");
        await driver.executeScript("window.scrollTo(0, 0);");
        let logoHome = await driver.wait(until.elementLocated(By.className('navbar-brand')), 5000);
        await logoHome.click();
        await driver.wait(until.urlContains('sp.senai.br'), 10000);
        let urlAtual = await driver.getCurrentUrl();
        if(urlAtual.includes('online.sp.senai.br')){
            console.log("--> Atenção: Continuamos no portal Online.");
        } else {
            console.log("--> Sucesso: Redirecionado para a Home do SENAI SP.");
       }
    } catch (erro) {
        console.error("!!! OCORREU UM ERRO NO TESTE !!!")
        console.error("Motivo do erro: ", erro);
    } finally {
        console.log("\nTestes concluídos. Finalizando o navegador.");
        await driver.sleep(3000);
        await driver.quit();
    }
}
iniciarTestes();