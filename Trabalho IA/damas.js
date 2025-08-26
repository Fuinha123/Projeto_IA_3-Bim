window.onload = function () {

  let box = document.querySelectorAll("td");

  let jogadorAtual = "claras"; 

  let jogadorContrario = "escuras";

  let lista = [[], [], [], [], [], [], [], []]; 

  let posBox = 0; 

  let jogaDenovo = false; 
  let modoAtaqueObrigatorio = true; 


  for (let i = 0; i < box.length; i++) {
    box[i].addEventListener("click", () => {
      clicar(i);
    });
  }

  for (let i = 0; i < lista.length; i++) {
    for (let j = 0; j < 8; j++) {
      lista[i][j] = box[posBox];
      posBox++;
    }
  }

  for (let i = 0; i < lista.length; i++) {
    for (let j = 0; j < 8; j++) {
      if ((i % 2 == 0 && j % 2 == 0) || (i % 2 != 0 && j % 2 != 0)) {
        lista[i][j].setAttribute("tipoDeQuadrado", "preto");

        if (i < 3) {
          lista[i][j].setAttribute("tipoBola", "escuras");
          lista[i][j].innerHTML = `<div class="escuras"></div>`;
          lista[i][j].setAttribute("temBola", 1);
        } else if (i > 4) {
          lista[i][j].setAttribute("tipoBola", "claras");
          lista[i][j].innerHTML = `<div class="claras"></div>`;
          lista[i][j].setAttribute("temBola", 1);
        }
      }
    }
  }



  function clicar(i) {
    let naoGerarCores;

    if (box[i].style.borderColor == "green") {
      apagarBolas(i);
    }

    if (
      box[i].style.borderColor == "yellow" ||
      box[i].style.borderColor == "green"
    ) {
      naoGerarCores = true;
    } else {
      naoGerarCores = false;
    }

    geraBola(i);
    limpaCores();

    if (!naoGerarCores || jogaDenovo) {
      trancar(jogadorAtual);
      geraCores(i);
    }

    if (modoAtaqueObrigatorio) {
      ataqueObrigatorio();
    }

    if (
      box[i].getAttribute("bloqueado") == 1 &&
      box[i].getAttribute("tipoBola") == jogadorAtual
    ) {
      let oneTime = false;
      for (let x = 0; x < box.length && !oneTime; x++) {
        if (
          box[x].getAttribute("bloqueado") != 1 &&
          box[x].getAttribute("tipoBola") == box[i].getAttribute("tipoBola")
        ) {
          box[x].style.borderColor = `#ffff00fc`;
          oneTime = true;
        }
      }
    }
  }


  function geraBola(i) {
    let bolaAnterior;
    let nrAnterior;

    if (box[i].style.borderColor == "green") {
      for (let x = 0; x < box.length; x++) {
        if (box[x].style.borderColor == "yellow") {
          bolaAnterior = box[x].getAttribute("tipoBola");
          nrAnterior = x;
          box[x].innerHTML = "";

          box[x].removeAttribute("temBola");
          box[x].setAttribute("temBola", 0);
          box[x].removeAttribute("tipoBola");

          if (box[x].getAttribute("rainha") == 1) {
            box[i].setAttribute("rainha", 1);
            if (bolaAnterior == "claras") {
              box[
                i
              ].innerHTML = `<div class="${bolaAnterior} rainhaClara"></div>`;
            } else if (bolaAnterior == "escuras") {
              box[
                i
              ].innerHTML = `<div class="${bolaAnterior} rainhaEscura"></div>`;
            }
          } else {
            box[i].innerHTML = `<div class="${bolaAnterior}"></div>`;
          }

          box[x].removeAttribute("rainha");
        }
      }

      box[i].setAttribute("tipoBola", bolaAnterior);
      box[i].setAttribute("temBola", 1);

      if (
        jogadaDisponivel(i, nrAnterior, 1, 1) ||
        jogadaDisponivel(i, nrAnterior, -1, 1) ||
        jogadaDisponivel(i, nrAnterior, 1, -1) ||
        jogadaDisponivel(i, nrAnterior, -1, -1)
      ) {
        jogaDenovo = true;
      } else {
        jogadorAtual = jogadorAtual == `claras` ? `escuras` : `claras`;
        jogadorContrario = jogadorContrario == `escuras` ? `claras` : `escuras`;
        jogaDenovo = false;
      }



      if (box[i].getAttribute("tipoBola") == "claras" && i < 8) {
        box[i].setAttribute("rainha", 1);
        box[i].innerHTML = `<div class="${bolaAnterior} rainhaClara"></div>`;
      }

      if (box[i].getAttribute("tipoBola") == "escuras" && i > 55) {
        box[i].setAttribute("rainha", 1);
        box[i].innerHTML = `<div class="${bolaAnterior} rainhaEscura"></div>`;
      }
    }

    for (let i = 0; i < box.length; i++) {
      if (box[i].getAttribute("tipoBola") == jogadorAtual) {
        box[i].setAttribute("bloqueado", 0);
      }
    }
  }


  function limpaCores() {
    for (let i = 0; i < box.length; i++) {
      box[i].style.borderColor = "";
    }
  }


  function geraCores(i) {
    for (let a in lista) {
      for (let b in lista[0]) {
        a *= 1;
        b *= 1;

        if (
          box[i] == lista[a][b] &&
          box[i].getAttribute("tipoDeQuadrado") == "preto" &&
          box[i].getAttribute("temBola") == 1 &&
          box[i].getAttribute("bloqueado") != 1 &&
          box[i].getAttribute("tipoBola") != jogadorContrario
        ) {
          box[i].style.borderColor = "yellow";

          gerarVerde(i, "claras", -1, -1);
          gerarVerde(i, "claras", -1, 1);
          gerarVerde(i, "escuras", 1, -1);
          gerarVerde(i, "escuras", 1, 1);

          if (box[i].getAttribute("rainha") == 1) {
            moverRainha(i, -1, -1);
            moverRainha(i, 1, -1);
            moverRainha(i, -1, 1);
            moverRainha(i, 1, 1);
          }

        }

        function gerarVerde(i, bola, linha, coluna) {


          let s1 = linha;
          let s2 = coluna;

          try {
            if (
              box[i].getAttribute("tipoBola") == bola &&
              lista[a + s1][b + s2].getAttribute("temBola") != 1
            ) {
              lista[a + s1][b + s2].style.borderColor = "green";
            }
            escanearDiagonais(i, s1, s2);
          } catch (error) {}
        }
      }
    }
  }


  function apagarBolas(i) {
    escanearApagar(i, -1, -1);
    escanearApagar(i, 1, -1);
    escanearApagar(i, -1, 1);
    escanearApagar(i, 1, 1);
  }

  function jogadaDisponivel(i, x, linha, coluna) {
    let s1 = linha;
    let s2 = coluna;

    try {
      for (let a in lista) {
        for (let b in lista[0]) {
          a *= 1;
          b *= 1;
          if (box[i] == lista[a][b]) {
            if (
              box[x] != lista[a - 1][b - 1] &&
              box[x] != lista[a + 1][b + 1] &&
              box[x] != lista[a + 1][b - 1] &&
              box[x] != lista[a - 1][b + 1]
            ) {
              if (
                lista[a + 1 * s1][b + 1 * s2].getAttribute("temBola") == 1 &&
                lista[a + 1 * s1][b + 1 * s2].getAttribute("tipoBola") !=
                  lista[a][b].getAttribute("tipoBola") &&
                lista[a + 2 * s1][b + 2 * s2].getAttribute("temBola") != 1
              ) {
                return true;
              } else {
                return false;
              }
            }
          }
        }
      }
    } catch (error) {}
  }

  function escanearDiagonais(i, linha, coluna) {
    let s1 = linha;
    let s2 = coluna;
    let caixaAmarela;

    for (let i = 0; i < box.length; i++) {
      if (box[i].style.borderColor == "yellow") {
        caixaAmarela = i;
      }
    }

    try {
      for (let a in lista) {
        for (let b in lista[0]) {
          a *= 1;
          b *= 1;
          if (box[i] == lista[a][b]) {
            let pos = 1;

            while (
              lista[a + pos * s1][b + pos * s2].getAttribute("temBola") == 1 &&
              lista[a + pos * s1][b + pos * s2].getAttribute("tipoBola") !=
                box[caixaAmarela].getAttribute("tipoBola") &&
              lista[a + (pos + 1) * s1][b + (pos + 1) * s2].getAttribute(
                "temBola"
              ) != 1
            ) {
              lista[a + (pos + 1) * s1][b + (pos + 1) * s2].style.borderColor =
                "green";
              lista[a + pos * s1][b + pos * s2].style.borderColor = "red";
              achouVuneravel = true;
              pos += 2;
            }
          }
        }
      }
    } catch (error) {}
  }


  function moverRainha(i, linha, coluna) {
    let s1 = linha;
    let s2 = coluna;

    try {
      for (let a in lista) {
        for (let b in lista[0]) {
          a *= 1;
          b *= 1;
          if (box[i] == lista[a][b]) {
            let pos = 1;

            while (
              lista[a + pos * s1][b + pos * s2].getAttribute("temBola") != 1
            ) {
              lista[a + pos * s1][b + pos * s2].style.borderColor = "green";
              pos++;
            }

            if (
              lista[a + pos * s1][b + pos * s2].getAttribute("temBola") == 1 &&
              lista[a + pos * s1][b + pos * s2].getAttribute("tipoBola") !=
                lista[a][b].getAttribute("tipoBola") &&
              lista[a + (pos + 1) * s1][b + (pos + 1) * s2].getAttribute(
                "temBola"
              ) != 1
            ) {
              lista[a + (pos + 1) * s1][b + (pos + 1) * s2].style.borderColor =
                "green";
              lista[a + pos * s1][b + pos * s2].style.borderColor = "red";
            }
          }
        }
      }
    } catch (error) {}
  }


  function escanearApagar(i, linha, coluna) {
    let s1 = linha;
    let s2 = coluna;

    for (let a in lista) {
      for (let b in lista[0]) {
        a *= 1;
        b *= 1;
        if (box[i] == lista[a][b]) {
          try {
            let ca = 1;
            let cb = 1;
            let temAmarelo = false;
            while (cb < 8) {
              if (
                lista[a + cb * s1][b + cb * s2].style.borderColor == "yellow"
              ) {
                temAmarelo = true;
                break;
              }
              cb++;
            }

            if (temAmarelo) {
              while (
                lista[a + ca * s1][b + ca * s2].style.borderColor != "yellow"
              ) {
                if (ca >= 8) {
                  break;
                }
                lista[a + ca * s1][b + ca * s2].innerHTML = "";
                lista[a + ca * s1][b + ca * s2].setAttribute("temBola", 0);
                lista[a + ca * s1][b + ca * s2].removeAttribute("tipoBola");
                lista[a + ca * s1][b + ca * s2].removeAttribute("rainha");
                ca++;
              }
            }
          } catch (error) {}
        }
      }
    }
  }


  function ataqueObrigatorio() {
    for (let a in lista) {
      for (let b in lista[0]) {
        a *= 1;
        b *= 1;
        try {
          if (lista[a][b].style.borderColor == "yellow") {
            if (
              lista[a - 1][b - 1].style.borderColor == "red" ||
              lista[a - 1][b + 1].style.borderColor == "red" ||
              lista[a + 1][b - 1].style.borderColor == "red" ||
              lista[a + 1][b + 1].style.borderColor == "red"
            ) {
              if (lista[a - 1][b - 1].style.borderColor == "green") {
                lista[a - 1][b - 1].style.borderColor = "";
              }
              if (lista[a - 1][b + 1].style.borderColor == "green") {
                lista[a - 1][b + 1].style.borderColor = "";
              }
              if (lista[a + 1][b - 1].style.borderColor == "green") {
                lista[a + 1][b - 1].style.borderColor = "";
              }
              if (lista[a + 1][b + 1].style.borderColor == "green") {
                lista[a + 1][b + 1].style.borderColor = "";
              }
            }
          }
        } catch (error) {}
      }
    }
  }


  function trancar(tipo) {

    for (let i = 0; i < box.length; i++) {
      if (
        box[i].getAttribute("temBola") == 1 &&
        box[i].getAttribute("tipoBola") == tipo
      ) {
        geraCores(i);
      }
    }

    let vermelhoAchado = false;

    for (let i = 0; i < box.length; i++) {
      if (box[i].style.borderColor == "red") {
        vermelhoAchado = true;
      }
    }

    if (vermelhoAchado) {
      vermelhoAchado = false;

      let dadoLivre = 0;

      for (let a in lista) {
        for (let b in lista[0]) {
          a *= 1;
          b *= 1;

          if (lista[a][b].style.borderColor == "yellow") {
            if (lista[a][b].getAttribute("rainha") == 1) {
              dadoLivre = verificarRainha(-1, -1);
              dadoLivre = verificarRainha(1, -1);
              dadoLivre = verificarRainha(-1, 1);
              dadoLivre = verificarRainha(1, 1);
            } else {
              try {
                if (
                  lista[a - 1][b - 1].getAttribute("temBola") == 1 &&
                  lista[a - 1][b - 1].getAttribute("tipoBola") !=
                    lista[a][b].getAttribute("tipoBola") &&
                  lista[a - 2][b - 2].getAttribute("temBola") != 1
                ) {
                  dadoLivre++;
                }
              } catch (error) {}
              try {
                if (
                  lista[a - 1][b + 1].getAttribute("temBola") == 1 &&
                  lista[a - 1][b + 1].getAttribute("tipoBola") !=
                    lista[a][b].getAttribute("tipoBola") &&
                  lista[a - 2][b + 2].getAttribute("temBola") != 1
                ) {
                  dadoLivre++;
                }
              } catch (error) {}

              try {
                if (
                  lista[a + 1][b - 1].getAttribute("temBola") == 1 &&
                  lista[a + 1][b - 1].getAttribute("tipoBola") !=
                    lista[a][b].getAttribute("tipoBola") &&
                  lista[a + 2][b - 2].getAttribute("temBola") != 1
                ) {
                  dadoLivre++;
                }
              } catch (error) {}

              try {
                if (
                  lista[a + 1][b + 1].getAttribute("temBola") == 1 &&
                  lista[a + 1][b + 1].getAttribute("tipoBola") !=
                    lista[a][b].getAttribute("tipoBola") &&
                  lista[a + 2][b + 2].getAttribute("temBola") != 1
                ) {
                  dadoLivre++;
                }
              } catch (error) {}
            }


            if (dadoLivre == 0) lista[a][b].setAttribute("bloqueado", 1);

            dadoLivre = 0;
          }
        }
      }
    }

    limpaCores();
  }


  function verificarRainha(linha, coluna) {
    let s1 = linha;
    let s2 = coluna;

    try {
      for (let a in lista) {
        for (let b in lista[0]) {
          a *= 1;
          b *= 1;
          if (
            lista[a][b].style.borderColor == "yellow" &&
            lista[a][b].getAttribute("rainha") == 1
          ) {
            let pos = 1;

            while (
              lista[a + pos * s1][b + pos * s2].getAttribute("temBola") != 1
            ) {
              pos++;
            }

            if (
              lista[a + pos * s1][b + pos * s2].getAttribute("temBola") == 1 &&
              lista[a + pos * s1][b + pos * s2].getAttribute("tipoBola") !=
                lista[a][b].getAttribute("tipoBola") &&
              lista[a + (pos + 1) * s1][b + (pos + 1) * s2].getAttribute(
                "temBola"
              ) != 1
            ) {
              return 1;
            }
          }
        }
      }
    } catch (error) {}
  }
};