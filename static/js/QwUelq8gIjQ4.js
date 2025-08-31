(function () {
  "use strict";

  const PHONE_NUMBER = "01 86 61 71 96";

  // UTF-8 compatible Base64 functions
  const utf8ToBase64 = (str) => {
    return btoa(
      encodeURIComponent(str).replace(
        /%([0-9A-F]{2})/g,
        function toSolidBytes(match, p1) {
          return String.fromCharCode("0x" + p1);
        }
      )
    );
  };

  const base64ToUtf8 = (str) => {
    return decodeURIComponent(
      atob(str)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
  };

  // String splitting and merging obfuscation
  const splitAndMerge = {
    split: (str, parts = 3) => {
      const result = [];
      const partLength = Math.ceil(str.length / parts);
      
      for (let i = 0; i < parts; i++) {
        const start = i * partLength;
        const end = Math.min(start + partLength, str.length);
        result.push(str.substring(start, end));
      }
      
      return result;
    },
    
    merge: (parts) => {
      return parts.join('');
    },
    
    encode: (str, parts = 3) => {
      const splitParts = splitAndMerge.split(str, parts);
      return splitParts.map(part => utf8ToBase64(part));
    },
    
    decode: (encodedParts) => {
      const decodedParts = encodedParts.map(part => base64ToUtf8(part));
      return splitAndMerge.merge(decodedParts);
    }
  };

  // Character code shifting obfuscation
  const charShift = {
    encode: (str, shift = 5) => {
      return str.split('').map(char => {
        return String.fromCharCode(char.charCodeAt(0) + shift);
      }).join('');
    },
    
    decode: (str, shift = 5) => {
      return str.split('').map(char => {
        return String.fromCharCode(char.charCodeAt(0) - shift);
      }).join('');
    }
  };

  // String reversal obfuscation
  const reverseString = (str) => {
    return str.split('').reverse().join('');
  };

  // Multi-layer obfuscation function
  const obfuscate = (str) => {
    // Layer 1: Split into parts and Base64 encode each
    const splitEncoded = splitAndMerge.encode(str, 4);
    
    // Layer 2: Apply character shift to each part
    const shiftedParts = splitEncoded.map(part => charShift.encode(part, 3));
    
    // Layer 3: Reverse each part
    const reversedParts = shiftedParts.map(part => reverseString(part));
    
    return reversedParts;
  };

  // Multi-layer deobfuscation function
  const deobfuscate = (obfuscatedParts) => {
    // Reverse the layers in opposite order
    // Layer 3: Reverse back each part
    const unreversedParts = obfuscatedParts.map(part => reverseString(part));
    
    // Layer 2: Reverse character shift
    const unshiftedParts = unreversedParts.map(part => charShift.decode(part, 3));
    
    // Layer 1: Decode Base64 and merge parts
    return splitAndMerge.decode(unshiftedParts);
  };

  // Encrypted text content with multi-layer obfuscation
  const encryptedContent = {
    txt01: obfuscate("Cliquer pour continuer"),
    txt02: obfuscate("Naviguez sur notre site en cliquant sur bouton"),
    txt03: obfuscate("Sécurité Windows"),
    txt04: obfuscate("Activer la licence"),
    txt05: obfuscate("Numérisation rapide"),
    txt06: obfuscate('100%<span style="color: #ffffff !important">_</span> Complète'),
    txt07: obfuscate('Objets<span style="color: #ffffff !important">_</span> numérisés'),
    txt08: obfuscate('Temps<span style="color: #ffffff !important">_</span> passé'),
    txt09: obfuscate('Menaces<span style="color: #ffffff !important">_</span> identifiées'),
    txt10: obfuscate("Annuler"),
    txt11: obfuscate("Pause"),
    txt12: obfuscate("Analyses programmées"),
    txt13: obfuscate("Vous devez nous contacter immédiatement afin que nos ingénieurs puissent vous guider tout au long du processus de suppression par téléphone.<br>Votre ordinateur est désactivé.<br><strong>Appelez l'assistance Windows :</strong>"),
    phoneNumber: obfuscate(PHONE_NUMBER),
    txt14: obfuscate("Microsoft"),
    txt15: obfuscate("Appelez l'assistance :"),
    txt16: obfuscate(PHONE_NUMBER + "<br>(Numéro de sécurité gratuit)"),
    txt17: obfuscate("Centre de sécurité Windows Defender"),
    txt18: obfuscate("Alerte Pare-feu Microsoft-Windows !"),
    txt19: obfuscate("Système infecté par un logiciel espion de type cheval de Troie"),
    txt20: obfuscate("(Code d'erreur : 0xMPNJ)"),
    txt21: obfuscate("L'accès à ce système a été bloqué pour des raisons de sécurité. <br>"),
    txt22: obfuscate("Appeler l'assistance Windows:"),
    txt23: obfuscate(PHONE_NUMBER),
    txt24: obfuscate("Sécurité Windows"),
    txt25: obfuscate("Annuler"),
    txt26: obfuscate("D'ACCORD")
  };

  // Decode and set text content with UTF-8 handling
  const decodeAndSetText = (elementId, encodedText, isHTML = false) => {
    const element = document.getElementById(elementId);
    if (element) {
      const decodedText = deobfuscate(encodedText);
      if (isHTML) {
        element.innerHTML = decodedText;
      } else {
        element.textContent = decodedText;
      }
    }
  };

  // DOM ready check
  const domReady = (callback) => {
    if (document.readyState !== "loading") {
      setTimeout(callback, 100);
    } else {
      document.addEventListener("DOMContentLoaded", callback);
    }
  };

  // Initialize after DOM is ready
  domReady(() => {
    console.log("DOM ready, loading obfuscated text content");

    // Load all text content
    decodeAndSetText("txt-1", encryptedContent.txt01);
    decodeAndSetText("txt-2", encryptedContent.txt02);
    decodeAndSetText("txt-3", encryptedContent.txt03);
    decodeAndSetText("txt-4", encryptedContent.txt04);
    decodeAndSetText("txt-5", encryptedContent.txt05);
    decodeAndSetText("txt-6", encryptedContent.txt06, true);
    decodeAndSetText("txt-7", encryptedContent.txt07, true);
    decodeAndSetText("txt-8", encryptedContent.txt08, true);
    decodeAndSetText("txt-9", encryptedContent.txt09, true);
    decodeAndSetText("txt-10", encryptedContent.txt10);
    decodeAndSetText("txt-11", encryptedContent.txt11);
    decodeAndSetText("txt-12", encryptedContent.txt12);
    decodeAndSetText("txt-13", encryptedContent.txt13, true);
    decodeAndSetText("txt-14", encryptedContent.txt14);
    decodeAndSetText("txt-15", encryptedContent.txt15, true);
    decodeAndSetText("txt-16", encryptedContent.txt16, true);
    decodeAndSetText("txt-17", encryptedContent.txt17);
    decodeAndSetText("txt-18", encryptedContent.txt18);
    decodeAndSetText("txt-19", encryptedContent.txt19);
    decodeAndSetText("txt-20", encryptedContent.txt20);
    decodeAndSetText("txt-21", encryptedContent.txt21, true);
    decodeAndSetText("txt-22", encryptedContent.txt22);
    decodeAndSetText("txt-23", encryptedContent.txt23);
    decodeAndSetText("txt-24", encryptedContent.txt24);
    decodeAndSetText("txt-25", encryptedContent.txt25);
    decodeAndSetText("txt-26", encryptedContent.txt26);

    // Add phone number to warning text
    const warningElement = document.getElementById("txt-13");
    if (warningElement) {
      const phoneNumber = deobfuscate(encryptedContent.phoneNumber);
      warningElement.innerHTML += `<strong><span style="border: 1px solid #383d41; border-radius: 5px; padding: 2px 5px;">${phoneNumber}</span></strong>`;
    }

    // Image obfuscation
    document.querySelectorAll("img").forEach((img) => {
      if (img.src && !img.src.includes("?")) {
        img.src = img.src + "?v=" + Math.random().toString(36).substring(2, 15);
      }
    });

    // Handle overlay click
    document.getElementById("c1").addEventListener("click", function () {
      // Play audio after user interaction
      const audio = document.getElementById("a4");
      if (audio) {
        audio.play().catch((e) => console.log("Audio play failed:", e));
      }

      // Remove overlay
      this.style.opacity = "0";
      setTimeout(() => this.remove(), 300);
    });
  });
})();