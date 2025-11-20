/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

// Utilitaire pour simuler l'exécution d'un script externe dans jsdom
function executeScript(filePath) {
  const scriptContent = fs.readFileSync(filePath, "utf8");
  eval(scriptContent);
}

describe("Chargement de index.html avec script.js", () => {
  beforeEach(() => {
    // Charge le HTML
    const htmlPath = path.resolve(__dirname, "../3-exercice/index.html");
    if (!fs.existsSync(htmlPath)) {
      throw new Error(`Fichier HTML non trouvé : ${htmlPath}`);
    }
    const html = fs.readFileSync(htmlPath, "utf8");
    document.documentElement.innerHTML = html;

    // Charge et exécute le JS externe
    const jsPath = path.resolve(__dirname, "../3-exercice/script.js");
    if (!fs.existsSync(jsPath)) {
      throw new Error(`Fichier JS non trouvé : ${jsPath}`);
    }
    executeScript(jsPath);
  });

  test("Quand on clique sur le bouton, paragraphe disparait", () => {
    const button = document.querySelector("button");
    button.click();
    button.click();
    const paragraph = document.querySelector("p");
    expect(paragraph.style.display).toBe("block");
  });
});
