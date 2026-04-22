window.TRANSLATIONS = {
  en: {
    pageTitle: "Memory Visualizer",
    htmlLang: "en",
    hero: {
      title: "Virtual Memory Visualizer",
      subtitle: "Prof. Andreas Heil, Heilbronn University of Applied Sciences",
      intro1: "Visualisation how adresses fit into a simplified process memory layout based on <span class=\"mono\">code</span>, <span class=\"mono\">heap</span>, free space, and <span class=\"mono\">stack</span>.",
      intro2: "Pick <span class=\"mono\">16-bit</span>, <span class=\"mono\">32-bit</span>, or <span class=\"mono\">64-bit</span>, type an address, and the page will highlight where that address lands in both the full address space and a local byte-level view."
    },
    lang: {
      english: "English",
      german: "German",
      switchToEnglish: "Switch to English",
      switchToGerman: "Switch to German"
    },
    badges: {
      teachingModelTitle: "Model",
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
      description: "This shows {bits} consecutive bytes in memory, centered on your selected address. The offset tells you how many bytes away each cell is from your address. Click any cell to jump to that address.",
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
    },
    freeList: {
      pageTitle: "Free List Visualizer",
      hero: {
        title: "Free List Visualizer",
        intro1: "Interactive free-list allocation and compaction behavior.",
        intro2: "Allocate blocks into selected gaps, trigger allocation errors on insufficient hole size, remove blocks, and manually compact memory to demonstrate defragmentation."
      },
      lang: {
        english: "English",
        german: "German"
      },
      badges: {
        modelTitle: "Model",
        modelValue: "Free List ",
        heapTitle: "Heap Size",
        goalTitle: "Teaching Goal",
        goalValue: "Fragmentation",
        heapUnits: "units"
      },
      legend: {
        allocated: "Allocated Block",
        free: "Free Hole (selectable)"
      },
      controls: {
        title: "Controls",
        description: "Choose a free hole, then allocate a block into that exact position. This makes free-list placement decisions visible and discussable in class.",
        elementName: "Element Name",
        elementSize: "Element Size (units)",
        selectedHole: "Selected Free Hole",
        allocate: "Allocate in selected Hole",
        reset: "Reset Demo",
        defragment: "Defragment (Manual)"
      },
      callout: {
        title: "How to use:",
        step1: "1) Create fragmentation by adding and removing blocks.",
        step2: "2) Try allocating into too-small holes to trigger visible allocator errors.",
        step3: "3) Trigger defragmentation manually and compare hole count before and after."
      },
      stats: {
        freeUnits: "Free Units",
        largestHole: "Largest Hole",
        holeCount: "Hole Count",
        externalFragmentation: "External Fragmentation"
      },
      heap: {
        title: "Heap Map",
        description: "Address range is shown left to right. Click any free segment to select where the next allocation should land."
      },
      panels: {
        freeList: "Free List",
        allocatedElements: "Allocated Elements"
      },
      freeListUi: {
        noHoleAvailable: "No free hole available",
        noHolesLeft: "No holes left. Memory is full.",
        holeLabel: "Hole",
        sizeLabel: "size"
      },
      allocationList: {
        noAllocatedElements: "No allocated elements.",
        idLabel: "id",
        startLabel: "start",
        sizeLabel: "size",
        endLabel: "end",
        remove: "Remove"
      },
      status: {
        selectedHole: "Selected hole {hole}.",
        invalidHole: "Please select a valid free hole first.",
        invalidSize: "Size must be a positive integer.",
        allocationTooSmall: "Allocation error: selected hole is too small (needs {needed}, has {available}).",
        allocated: "Allocated {name} in hole start={start} with size={size}.",
        removed: "Removed {name}. New free hole(s) created.",
        defragmented: "Defragmentation complete: allocated blocks compacted toward lower addresses.",
        reset: "Demo reset. Select a hole and allocate."
      }
    }
  },
  de: {
    pageTitle: "Speicherabbild-Visualizer",
    htmlLang: "de",
    hero: {
      title: "Virtual Memory Visualizer",
      subtitle: "Prof. Andreas Heil, Hochschule Heilbronn",
      intro1: "Darstellung von Adressen in einem vereinfachten Prozess-Speicherlayout basierend auf <span class=\"mono\">Code</span>, <span class=\"mono\">Heap</span>, freier Bereich und <span class=\"mono\">Stack</span>.",
      intro2: "Wählen Sie <span class=\"mono\">16-Bit</span>, <span class=\"mono\">32-Bit</span> oder <span class=\"mono\">64-Bit</span>. Geben Sie eine Adresse ein, und die Seite markiert, wo diese Adresse sowohl im gesamten Adressraum als auch in der detaillierten Byte-Ansicht liegt."
    },
    lang: {
      english: "Englisch",
      german: "Deutsch",
      switchToEnglish: "Zu Englisch wechseln",
      switchToGerman: "Zu Deutsch wechseln"
    },
    badges: {
      teachingModelTitle: "Modell",
      teachingModelValue: "Virtueller Adressraum im Speicher",
      inputTitle: "Eingabe",
      inputValue: "Hex, dezimal oder binär",
      zoomTitle: "Zoom",
      zoomValue: "Detail Byte-Fenster"
    },
    legend: {
      code: "Code / Text",
      heap: "Heap",
      free: "Verfügbarer Speicher",
      stack: "Stack"
    },
    controls: {
      title: "Steuerung",
      description: "Geben Sie eine Adresse ein. Der Zeiger springt an diese Adresse. Das Feld akzeptiert Werte wie <span class=\"mono\">0x7fff</span>, <span class=\"mono\">1024</span> oder <span class=\"mono\">0b1010</span>.",
      addressSize: "Adressgrösse",
      address: "Adresse",
      visualize: "Adresse anzeigen",
      random: "Zufallsadresse",
      quickExamples: "Schnellzugriff"
    },
    callout: {
      title: "Diagramm lesen",
      p1: "Niedrige Adressen liegen oben. Hohe Adressen liegen unten, wo sich in diesem vereinfachten Modell der Stack befindet.",
      p2: "Reale Systeme sind komplexer. Dieses Layout zeigt warum der Heap positiv und der Stack negativ wächst."
    },
    stats: {
      maxAddress: "Maximale Adresse",
      addressSpaceSize: "Grösse des Adressraums",
      currentWidth: "Aktuelle Breite:",
      virtualAddresses: "virtuelle Adressen",
      addresses: "Adressen"
    },
    overview: {
      stackLabel: "Stack",
      stackText: "Funktionsaufrufe, Rücksprungadressen und lokale Variablen. Wächst üblicherweise negativ.",
      freeLabel: "Freier Bereich",
      freeText: "Platz zwischen Stack und Heap.",
      heapLabel: "Heap",
      heapText: "Dynamisch reservierter Speicher. Wächst üblicherweise positiv.",
      codeLabel: "Code",
      codeText: "Programminstruktionen und statische Daten am Anfang des Adressraums.",
      selectedAddressMarker: "Ausgewählte Adresse",
      title: "Überblick",
      description: "Die Markierung zeigt, wo die ausgewählte Adresse im Prozess-Adressraum liegt, mit niedrigen Adressen oben und hohen Adressen unten.",
      selectedAddress: "Ausgewählte Adresse",
      region: "Bereich",
      offsetInRegion: "Offset im Bereich",
      percentThroughSpace: "Lage im Adressraum",
      bitNoteTitle: "64-Bit-Hinweis",
      bitNoteText: "Für Lehrzwecke behandelt diese Seite <span class=\"mono\">64-Bit</span> als sehr grossen virtuellen Adressraum. Reale Prozessoren verwenden oft nur einen Teil aller möglichen 64-Bit-Adressen.",
      fromRegionStart: "ab Bereichsanfang",
      regionSizePrefix: "Bereichsgrösse in diesem Modell:",
      regionSizeSuffix: "Adressen."
    },
    window: {
      title: "Detail Byte-Fenster",
      description: "Dies zeigt {bits} aufeinanderfolgende Bytes im Speicher, zentriert um die ausgewählte Adresse. Der Offset zeigt, wie viele Bytes jede Zelle von Ihrer Adresse entfernt ist. Klicken Sie auf eine Zelle, um zu dieser Adresse zu springen.",
      showing: "Angezeigt:",
      to: "bis",
      yourAddress: "IHRE ADRESSE",
      yourAddrShort: "IHRE ADR."
    },
    binary: {
      title: "Binäransicht",
      description: "Jede Adresse ist letztlich nur eine Binärzahl. Grössere Adressbreiten ermöglichen mehr eindeutige Adressen."
    },
    regions: {
      code: {
        label: "Code- / Textsegment",
        description: "Dieser Bereich repräsentiert Programminstruktionen und statische Daten, die im klassischen Prozess-Speicherdiagramm an niedrigen Adressen liegen."
      },
      heap: {
        label: "Heap",
        description: "Der Heap wird für dynamische Speicherbelegung verwendet. Wenn ein Programm während der Laufzeit Speicher anfordert, wächst der Heap positiv in den freien Bereich."
      },
      free: {
        label: "Freier Bereich",
        description: "Dieser Bereich ist momentan ungenutzt. Im klassischen Modell trennt er den positiv wachsenden Heap vom negativ wachsenden Stack."
      },
      stack: {
        label: "Stack",
        description: "Der Stack speichert u.A. Rücksprungadressen und lokale Variablen. In diesem vereinfachten Model liegt er bei einer hohen Adresse und wächst negativ."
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
      notationOnly: "Verwenden Sie nur hexadezimale, dezimale oder binäre Schreibweise.",
      parseFailed: "Diese Adresse konnte nicht gelesen werden.",
      nonNegative: "Adressen dürfen nicht negativ sein.",
      tooLarge: "Diese Adresse ist grösser als der ausgewählte {bits}-Bit-Adressraum.",
      outsideRegion: "Die Adresse liegt im Modell, aber ausserhalb eines benannten Lehrbereichs.",
      mappedTo: "Adresse liegt in {region}."
    },
    freeList: {
      pageTitle: "Free-List-Visualizer",
      hero: {
        title: "Free-List-Visualizer",
        intro1: "Interaktive Free-List-Allokation und Defragmentierung.",
        intro2: "Allokieren Sie Blöcke in ausgewählte Lücken, erzeugen Sie Allokationsfehler bei zu kleinen Lücken, entfernen Sie Blöcke und starten Sie die Defragmentierung."
      },
      lang: {
        english: "Englisch",
        german: "Deutsch"
      },
      badges: {
        modelTitle: "Modell",
        modelValue: "Free List",
        heapTitle: "Heap-Grösse",
        goalTitle: "Lehrziel",
        goalValue: "Fragmentierung",
        heapUnits: "Einheiten"
      },
      legend: {
        allocated: "Allokierter Block",
        free: "Freie Lücke (wählbar)"
      },
      controls: {
        title: "Steuerung",
        description: "Wählen Sie zuerst eine freie Lücke und allokieren Sie dann einen Block genau dort. So werden Free-List-Platzierungsentscheidungen im Unterricht sichtbar.",
        elementName: "Elementname",
        elementSize: "Elementgrösse (Einheiten)",
        selectedHole: "Ausgewählte freie Lücke",
        allocate: "In ausgewählter Lücke allokieren",
        reset: "Demo zurücksetzen",
        defragment: "Defragmentieren (manuell)"
      },
      callout: {
        title: "Einsatz in der Vorlesung",
        step1: "1) Erzeugen Sie Fragmentierung durch ungleichmässiges Hinzufügen und Entfernen von Blöcken.",
        step2: "2) Versuchen Sie in zu kleine Lücken zu allokieren, um sichtbare Allokationsfehler zu zeigen.",
        step3: "3) Starten Sie die Defragmentierung manuell und vergleichen Sie die Anzahl der Lücken davor und danach."
      },
      stats: {
        freeUnits: "Freie Einheiten",
        largestHole: "Grösste Lücke",
        holeCount: "Anzahl Lücken",
        externalFragmentation: "Externe Fragmentierung"
      },
      heap: {
        title: "Heap-Karte",
        description: "Der Adressbereich wird von links nach rechts gezeigt. Klicken Sie auf ein freies Segment, um die Position für die nächste Allokation zu wählen."
      },
      panels: {
        freeList: "Free List",
        allocatedElements: "Allokierte Elemente"
      },
      freeListUi: {
        noHoleAvailable: "Keine freie Lücke verfügbar",
        noHolesLeft: "Keine Lücken mehr. Der Speicher ist voll.",
        holeLabel: "Lücke",
        sizeLabel: "Grösse"
      },
      allocationList: {
        noAllocatedElements: "Keine allokierten Elemente.",
        idLabel: "ID",
        startLabel: "Start",
        sizeLabel: "Grösse",
        endLabel: "Ende",
        remove: "Entfernen"
      },
      status: {
        selectedHole: "Lücke {hole} ausgewählt.",
        invalidHole: "Bitte wählen Sie zuerst eine gültige freie Lücke.",
        invalidSize: "Die Grösse muss eine positive ganze Zahl sein.",
        allocationTooSmall: "Allokationsfehler: Ausgewählte Lücke ist zu klein (benötigt {needed}, hat {available}).",
        allocated: "{name} wurde in Lücke start={start} mit Grösse={size} allokiert.",
        removed: "{name} entfernt. Neue freie Lücke(n) entstanden.",
        defragmented: "Defragmentierung abgeschlossen: allokierte Blöcke wurden zu niedrigeren Adressen verschoben.",
        reset: "Demo zurückgesetzt. Wählen Sie eine Lücke und allokieren Sie."
      }
    }
  }
};
