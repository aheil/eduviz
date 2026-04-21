window.TRANSLATIONS = {
  en: {
    pageTitle: "Memory Map Visualizer",
    htmlLang: "en",
    hero: {
      title: "Virtual Memory Map Visualizer",
      subtitle: "Prof. Andreas Heil, Heilbronn University of Applied Sciences",
      intro1: "Explore how an address fits into a simplified process memory layout inspired by classic operating-systems diagrams: <span class=\"mono\">code</span>, <span class=\"mono\">heap</span>, free space, and <span class=\"mono\">stack</span>.",
      intro2: "Pick <span class=\"mono\">16-bit</span>, <span class=\"mono\">32-bit</span>, or <span class=\"mono\">64-bit</span>, type an address, and the page will highlight where that address lands in both the full address space and a local byte-level view."
    },
    lang: {
      english: "English",
      german: "German",
      switchToEnglish: "Switch to English",
      switchToGerman: "Switch to German"
    },
    badges: {
      teachingModelTitle: "Teaching Model",
      teachingModelValue: "Process view of memory",
      inputTitle: "Input",
      inputValue: "Hex, decimal, or binary",
      zoomTitle: "Zoom",
      zoomValue: "Local byte window"
    },
    legend: {
      code: "Code / text",
      heap: "Heap",
      free: "Free space",
      stack: "Stack"
    },
    controls: {
      title: "Controls",
      description: "Enter an address and jump to it. The input accepts values like <span class=\"mono\">0x7fff</span>, <span class=\"mono\">1024</span>, or <span class=\"mono\">0b1010</span>.",
      addressSize: "Address Size",
      address: "Address",
      visualize: "Visualize Address",
      random: "Random Address",
      quickExamples: "Quick Examples"
    },
    callout: {
      title: "Reading the Diagram",
      p1: "Lower addresses are near the top. Higher addresses are near the bottom, where the stack lives in this simplified model.",
      p2: "Real systems are more complex, but this layout is useful for showing why the heap grows upward and the stack grows downward."
    },
    stats: {
      maxAddress: "Maximum Address",
      addressSpaceSize: "Address Space Size",
      currentWidth: "Current width:",
      virtualAddresses: "virtual addresses",
      addresses: "addresses"
    },
    overview: {
      stackLabel: "Stack",
      stackText: "Function calls, return addresses, and local variables. Usually grows downward.",
      freeLabel: "Free Space",
      freeText: "Room between the stack and heap.",
      heapLabel: "Heap",
      heapText: "Dynamically allocated memory. Usually grows upward.",
      codeLabel: "Code",
      codeText: "Program instructions and static data at the low end of memory.",
      selectedAddressMarker: "Selected address",
      title: "Overview",
      description: "The marker shows where the selected address lives in the process address space, with low addresses at the top and high addresses at the bottom.",
      selectedAddress: "Selected Address",
      region: "Region",
      offsetInRegion: "Offset In Region",
      percentThroughSpace: "Percent Through Space",
      bitNoteTitle: "64-bit Note",
      bitNoteText: "For teaching, this page treats <span class=\"mono\">64-bit</span> as a very large virtual address space. Real processors often use a subset of all possible 64-bit addresses.",
      fromRegionStart: "from region start",
      regionSizePrefix: "Region size in this model:",
      regionSizeSuffix: "addresses."
    },
    window: {
      title: "Local Byte Window",
      description: "This shows 64 consecutive bytes in memory, centered on your selected address. The offset tells you how many bytes away each cell is from your address. Click any cell to jump to that address.",
      showing: "Showing:",
      to: "to",
      yourAddress: "YOUR ADDRESS",
      yourAddrShort: "YOUR ADDR"
    },
    binary: {
      title: "Binary View",
      description: "Every address is just a binary number. Larger address sizes allow more unique addresses."
    },
    regions: {
      code: {
        label: "Code / Text Segment",
        description: "This region represents program instructions and fixed data placed at low addresses in the classic process memory diagram."
      },
      heap: {
        label: "Heap",
        description: "The heap is used for dynamic allocation. As a program requests memory while it runs, the heap usually grows upward into free space."
      },
      free: {
        label: "Free Space",
        description: "This area is currently unused. In the classic model, it separates the upward-growing heap from the downward-growing stack."
      },
      stack: {
        label: "Stack",
        description: "The stack stores local variables, return addresses, and call frames. In this teaching model, it sits at high addresses and grows downward."
      }
    },
    presets: {
      code: "Code",
      heap: "Heap",
      free: "Free",
      stack: "Stack"
    },
    status: {
      enterAddress: "Enter an address first.",
      notationOnly: "Use hex, decimal, or binary notation only.",
      parseFailed: "That address could not be parsed.",
      nonNegative: "Addresses cannot be negative.",
      tooLarge: "That address is larger than the selected {bits}-bit address space.",
      outsideRegion: "The address is inside the model, but outside a named teaching region.",
      mappedTo: "Address mapped to {region}."
    }
  },
  de: {
    pageTitle: "Speicherabbild-Visualizer",
    htmlLang: "de",
    hero: {
      title: "Visualizer fuer virtuelle Speicherabbilder",
      subtitle: "Prof. Andreas Heil, Hochschule Heilbronn",
      intro1: "Erkunden Sie, wie eine Adresse in ein vereinfachtes Prozess-Speicherlayout passt, das von klassischen Betriebssystem-Diagrammen inspiriert ist: <span class=\"mono\">Code</span>, <span class=\"mono\">Heap</span>, freier Bereich und <span class=\"mono\">Stack</span>.",
      intro2: "Waehlen Sie <span class=\"mono\">16-Bit</span>, <span class=\"mono\">32-Bit</span> oder <span class=\"mono\">64-Bit</span>, geben Sie eine Adresse ein, und die Seite markiert, wo diese Adresse sowohl im gesamten Adressraum als auch in der lokalen Byte-Ansicht liegt."
    },
    lang: {
      english: "Englisch",
      german: "Deutsch",
      switchToEnglish: "Zu Englisch wechseln",
      switchToGerman: "Zu Deutsch wechseln"
    },
    badges: {
      teachingModelTitle: "Lehrmodell",
      teachingModelValue: "Prozesssicht auf Speicher",
      inputTitle: "Eingabe",
      inputValue: "Hex, dezimal oder binaer",
      zoomTitle: "Zoom",
      zoomValue: "Lokales Byte-Fenster"
    },
    legend: {
      code: "Code / Text",
      heap: "Heap",
      free: "Freier Bereich",
      stack: "Stack"
    },
    controls: {
      title: "Steuerung",
      description: "Geben Sie eine Adresse ein und springen Sie dorthin. Das Feld akzeptiert Werte wie <span class=\"mono\">0x7fff</span>, <span class=\"mono\">1024</span> oder <span class=\"mono\">0b1010</span>.",
      addressSize: "Adressgroesse",
      address: "Adresse",
      visualize: "Adresse anzeigen",
      random: "Zufallsadresse",
      quickExamples: "Schnellbeispiele"
    },
    callout: {
      title: "Diagramm lesen",
      p1: "Niedrige Adressen liegen oben. Hohe Adressen liegen unten, wo sich in diesem vereinfachten Modell der Stack befindet.",
      p2: "Reale Systeme sind komplexer, aber dieses Layout zeigt gut, warum der Heap nach oben waechst und der Stack nach unten."
    },
    stats: {
      maxAddress: "Maximale Adresse",
      addressSpaceSize: "Groesse des Adressraums",
      currentWidth: "Aktuelle Breite:",
      virtualAddresses: "virtuelle Adressen",
      addresses: "Adressen"
    },
    overview: {
      stackLabel: "Stack",
      stackText: "Funktionsaufrufe, Ruecksprungadressen und lokale Variablen. Waechst ueblicherweise nach unten.",
      freeLabel: "Freier Bereich",
      freeText: "Platz zwischen Stack und Heap.",
      heapLabel: "Heap",
      heapText: "Dynamisch reservierter Speicher. Waechst ueblicherweise nach oben.",
      codeLabel: "Code",
      codeText: "Programm-Instruktionen und statische Daten am unteren Ende des Speichers.",
      selectedAddressMarker: "Ausgewaehlte Adresse",
      title: "Ueberblick",
      description: "Die Markierung zeigt, wo die ausgewaehlte Adresse im Prozess-Adressraum liegt, mit niedrigen Adressen oben und hohen Adressen unten.",
      selectedAddress: "Ausgewaehlte Adresse",
      region: "Bereich",
      offsetInRegion: "Offset im Bereich",
      percentThroughSpace: "Anteil im Adressraum",
      bitNoteTitle: "64-Bit-Hinweis",
      bitNoteText: "Fuer Lehrzwecke behandelt diese Seite <span class=\"mono\">64-Bit</span> als sehr grossen virtuellen Adressraum. Reale Prozessoren verwenden oft nur einen Teil aller moeglichen 64-Bit-Adressen.",
      fromRegionStart: "ab Bereichsanfang",
      regionSizePrefix: "Bereichsgroesse in diesem Modell:",
      regionSizeSuffix: "Adressen."
    },
    window: {
      title: "Lokales Byte-Fenster",
      description: "Dies zeigt 64 aufeinanderfolgende Bytes im Speicher, zentriert um Ihre ausgewaehlte Adresse. Der Offset zeigt, wie viele Bytes jede Zelle von Ihrer Adresse entfernt ist. Klicken Sie auf eine Zelle, um zu dieser Adresse zu springen.",
      showing: "Angezeigt:",
      to: "bis",
      yourAddress: "IHRE ADRESSE",
      yourAddrShort: "IHRE ADR."
    },
    binary: {
      title: "Binaeransicht",
      description: "Jede Adresse ist letztlich nur eine Binaerzahl. Groessere Adressbreiten ermoeglichen mehr eindeutige Adressen."
    },
    regions: {
      code: {
        label: "Code- / Textsegment",
        description: "Dieser Bereich repraesentiert Programminstruktionen und feste Daten, die im klassischen Prozess-Speicherdiagramm an niedrigen Adressen liegen."
      },
      heap: {
        label: "Heap",
        description: "Der Heap wird fuer dynamische Speicherbelegung verwendet. Wenn ein Programm waehrend der Laufzeit Speicher anfordert, waechst der Heap meist nach oben in den freien Bereich."
      },
      free: {
        label: "Freier Bereich",
        description: "Dieser Bereich ist momentan ungenutzt. Im klassischen Modell trennt er den nach oben wachsenden Heap vom nach unten wachsenden Stack."
      },
      stack: {
        label: "Stack",
        description: "Der Stack speichert lokale Variablen, Ruecksprungadressen und Aufrufrahmen. In diesem Lehrmodell liegt er bei hohen Adressen und waechst nach unten."
      }
    },
    presets: {
      code: "Code",
      heap: "Heap",
      free: "Frei",
      stack: "Stack"
    },
    status: {
      enterAddress: "Geben Sie zuerst eine Adresse ein.",
      notationOnly: "Verwenden Sie nur hexadezimale, dezimale oder binaere Schreibweise.",
      parseFailed: "Diese Adresse konnte nicht gelesen werden.",
      nonNegative: "Adressen duerfen nicht negativ sein.",
      tooLarge: "Diese Adresse ist groesser als der ausgewaehlte {bits}-Bit-Adressraum.",
      outsideRegion: "Die Adresse liegt im Modell, aber ausserhalb eines benannten Lehrbereichs.",
      mappedTo: "Adresse liegt in {region}."
    }
  }
};
