(() => {
    const CARD_URL = "https://www.clinicacrezo.com.br/cartao.html";
    const statusEl = document.getElementById("vcard-status");
  
    const setStatus = (msg) => {
      statusEl.textContent = msg;
      clearTimeout(setStatus._t);
      setStatus._t = setTimeout(() => {
        statusEl.textContent = "";
      }, 3500);
    };
  
    // 1. Download de vCard (.vcf) para salvar na agenda
    document.getElementById("btn-salvar-contato").addEventListener("click", () => {
      const vcard = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Crezo;Dr.;;;",
        "FN:Dr. Crezo - Clínica Crezo",
        "ORG:Clínica Crezo",
        "TITLE:Cirurgião-dentista (CRO-RJ 25610)",
        "TEL;TYPE=WORK,VOICE:+552422457177",
        "URL:https://www.clinicacrezo.com.br/",
        "ADR;TYPE=WORK:;;Rua Marechal Deodoro\\, 79 - Centro;Petrópolis;RJ;25620-150;Brasil",
        "NOTE:Endodontia, Dentística, Prótese Dentária, Implantodontia e Reabilitação Oral. Instagram: @gorazilcrezo",
        "END:VCARD"
      ].join("\r\n");
  
      const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "dr-crezo-clinica-crezo.vcf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Contato baixado — abra para salvar na agenda.");
    });
  
    // 2. Exibir / ocultar QR Code
    const btnQr = document.getElementById("btn-qr");
    const blocoQr = document.getElementById("bloco-qr");
    const qrImg = document.getElementById("qr-img");
  
    btnQr.addEventListener("click", () => {
      const willOpen = blocoQr.hidden;
      if (willOpen && !qrImg.src) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=0&color=174b49&data=${encodeURIComponent(CARD_URL)}`;
      }
      blocoQr.hidden = !willOpen;
      btnQr.setAttribute("aria-expanded", String(willOpen));
      btnQr.textContent = willOpen ? "Ocultar QR Code" : "Mostrar QR Code";
    });
  
    // 3. Compartilhar link nativamente ou copiar
    document.getElementById("btn-compartilhar").addEventListener("click", async () => {
      const shareData = {
        title: "Dr. Crezo — Clínica Crezo",
        text: "Cartão de visitas digital do Dr. Crezo (CRO-RJ 25610) — Petrópolis/RJ",
        url: CARD_URL
      };
  
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(CARD_URL);
          setStatus("Link do cartão copiado!");
        } else {
          setStatus("Copie o endereço: " + CARD_URL);
        }
      } catch (err) {
        if (err && err.name !== "AbortError") {
          setStatus("Não foi possível compartilhar agora.");
        }
      }
    });
  })();