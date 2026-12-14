export const deTranslations: Record<string, string> = {
  'uploadDemo.api.inline': 'Gemeinsames Upload-Panel im Dialog anzeigen und das schwebende Panel ausblenden.',
  'uploadDemo.dialog.panel.title': 'Dateien hochladen',
  'uploadDemo.dialog.cancel': 'Abbrechen',
  'uploadDemo.dialog.retry': 'Erneut versuchen',
  'uploadDemo.dialog.remove': 'Entfernen',
  'uploadDemo.dialog.summary.success': '{0} Dateien hochgeladen · {1}',
  'uploadDemo.dialog.clearCompleted': 'Abgeschlossene löschen',
  'uploadDemo.dialog.cancelAll': 'Alle abbrechen',
  'uploadDemo.dialog.cancel.confirm':
    '{0} aktive Uploads dieser Warteschlange abbrechen? Fertige Dateien bleiben erhalten.',
  'uploadDemo.dialog.confirm.background': 'Im Hintergrund weiter hochladen',
  'uploadDemo.dialog.close': 'Schließen',
  'uploadDemo.dialog.status.queued': 'In Warteschlange',
  'uploadDemo.dialog.status.uploading': 'Wird hochgeladen',
  'uploadDemo.dialog.status.processing': 'Wird verarbeitet',
  'uploadDemo.dialog.status.success': 'Hochgeladen',
  'uploadDemo.dialog.status.error': 'Fehlgeschlagen',
  'uploadDemo.dialog.status.cancelled': 'Abgebrochen',
  'uploadDemo.api.scope':
    'Stabiler Zielschlüssel zur Duplikaterkennung. Verwenden Sie je Ziel einen eigenen Schlüssel und einen zielgebundenen Adapter.',
  'uploadDemo.api.duplicateSelected':
    'Gibt die vorhandene Upload-ID aus, damit ein Dialog das Duplikat in seiner Liste finden kann.',
  'uploadDemo.api.suppressed': 'Blendet das gemeinsame Dock aus, während ein Dialog dieselbe Warteschlange zeigt.',
  'uploadDemo.minimizeBackground': 'Im Hintergrund fortsetzen',
  'uploadDemo.autoInfo':
    'Dateien werden nach der Prüfung automatisch hochgeladen. Minimieren Sie diesen Dialog, um weiterzuarbeiten. Lassen Sie diesen Browser-Tab geöffnet, bis die Uploads abgeschlossen sind.',
  'uploadDemo.destination': 'Ziel',
  'selectionDemo.remove': 'Entfernen',

  'selectionDemo.selectedTitle': 'Ausgewählte Organisationen',
  'selectionDemo.selectedCount': '{0} ausgewählt · höchstens {1}',
  'selectionDemo.server': 'Server-seitige Auswahl',
  'selectionDemo.serverHelp':
    'Fordert eine begrenzte Seite aus dem kontrollierten HTTP-Testdatensatz an. Auswählen oder Löschen von Zeilen betrifft nur die Zeilen der aktuell gefilterten Seite.',
  'selectionDemo.serverSavedHelp':
    'Gespeicherte Schlüssel bleiben über Seiten-, Filter- und Sortieränderungen erhalten. „Gespeicherte Schlüssel laden“ stellt Elm (org-s-05), Koa (org-s-11), Oak (org-s-15) und Willow (org-s-23) wieder her; Elm ist in Wartung, die übrigen liegen auf nicht angeforderten Seiten. Zurücksetzen stellt Quince (org-s-17) und Willow (org-s-23) wieder her.',
  'selectionDemo.serverScope': 'Bereich',
  'selectionDemo.serverCommerce': 'Handel',
  'selectionDemo.serverPublic': 'Öffentlich',
  'selectionDemo.serverNameFilter': 'Organisationen nach Name filtern',
  'selectionDemo.serverSummary': 'Ausgewählte Schlüssel ({0})',
  'selectionDemo.serverOffPage': 'Gespeicherter Schlüssel von einer nicht angeforderten Seite',
  'selectionDemo.serverEmpty': 'Keine Organisationen entsprechen dieser Serverseite.',
  'selectionDemo.serverLoading': 'Diese Serverseite wird geladen…',
  'selectionDemo.serverEvidence': 'Serverantwort: Seite {0} von {1}, {2} Treffer, Bereich {3}, {4}.',
  'selectionDemo.serverSortAsc': 'Name aufsteigend',
  'selectionDemo.serverSortDesc': 'Name absteigend',
  'selectionDemo.serverLoadSaved': 'Gespeicherte Schlüssel laden',
  'selectionDemo.serverSubmit': 'Schlüssel übermitteln',
  'selectionDemo.serverSubmitted': 'Übermittelte Schlüssel: {0}',
  'selectionDemo.serverPicker': 'Wiederverwendbare Server-Auswahl',
  'selectionDemo.serverPickerHelp':
    'Die Auswahlkomponente besitzt die Serverabfrage, das Laden, den Fehler und das Wiederholen; die übergeordnete Gruppe besitzt Werte, Validierung und die gespeicherte Schlüsselbasis. Zurücksetzen stellt Maple (org-s-13) und Yarrow (org-s-25) wieder her.',
  'selectionDemo.unavailableName': 'Nicht verfügbare Organisation',
  'selectionDemo.unverifiedName': 'Nicht überprüfte Organisation',
  'selectionDemo.removeKey': '{0} entfernen',
  'selectionDemo.verificationHelp':
    'Die ausgewählten Organisationen wurden noch nicht überprüft. Warten Sie auf das Laden oder versuchen Sie es vor dem Speichern erneut.',
  'selectionDemo.unavailableHelp':
    'Entfernen Sie nicht verfügbare Organisationen oder versuchen Sie es vor dem Speichern erneut.',
  'selectionDemo.unavailableError': 'Entfernen Sie nicht verfügbare Organisationen vor dem Speichern.',

  'selectionDemo.savedHelp':
    'Gespeichelte Auswahl laden stellt Organization 2 (org-2) und einen in dieser Liste fehlenden Schlüssel wieder her. Aktualisieren ersetzt die Liste und behält ausgewählte Schlüssel. Zurücksetzen stellt Organization 2 wieder her.',
  'selectionDemo.pickerHelp':
    'Der Picker verwaltet Laden und Tabelle; die Elternkomponente verwaltet Validierung und Senden. Zurücksetzen stellt Organization 1 (org-1) wieder her.',
  'selectionDemo.reference.overview':
    'Umschließt genau ein natives Clarity-Datagrid mit einem einfachen Label. Das Formular nur an das Auswahlfeld oder den Picker-Host binden.',
  'selectionDemo.reference.required':
    'Markiert das Feld als erforderlich und aktiviert Angular RequiredValidator beim direkt gebundenen Steuerelement.',
  'selectionDemo.reference.helper': 'Lokalisierter Hilfetext, der dem Datagrid zugeordnet ist.',
  'selectionDemo.reference.error':
    'Lokalisierte Validierungsmeldung bei ungültigem, berührtem oder abgesendetem Formularfeld.',
  'selectionDemo.reference.layout': 'Feldlayout; übernimmt ohne Angabe das umgebende Clarity-Formularlayout.',
  'selectionDemo.reference.readonly':
    'Verhindert Auswahländerungen; Navigation und Aufnahme in Formularwerte bleiben erhalten.',
  'selectionDemo.reference.itemAvailability':
    'Liefert disabled und einen lokalisierten disabledReason je Element. Bereits gewählte nicht verfügbare Elemente bleiben entfernbar.',
  'selectionDemo.reference.value':
    'Einzelauswahl speichert einen stabilen Schlüssel oder null; Mehrfachauswahl geordnete Schlüssel. Fehlende und nicht auf der Seite sichtbare Schlüssel bleiben erhalten.',
  'selectionDemo.reference.native':
    'Modus mit clrDgSelectionType, Identität mit clrDgItemsIdentityFn und Daten mit clrDgItems konfigurieren. Spalten, Filter, Sortierung und Seitenwechsel bleiben beim Aufrufer.',
  'selectionDemo.reference.picker':
    'Der Picker verwaltet Abfrage, Laden, Fehler und Wiederholung und gibt ausgewählte Schlüssel über ein keys-Modell aus. Die Seite bindet ihr eigenes Steuerelement direkt an cll-datagrid-selection und besitzt Validierung und Absenden.',
  'selectionDemo.reference.events':
    'Angular valueChanges und toSignalForm am ursprünglichen Formular verwenden. Keine separaten Auswahlausgaben oder öffentlichen imperativen Methoden.',

  'selectionDemo.horizontal': 'Horizontales Layout',
  'selectionDemo.loadSaved': 'Gespeicherte Auswahl laden',
  'selectionDemo.readonly': 'Schreibgeschützt',
  'selectionDemo.policyName': 'Richtlinienname',
  'selectionDemo.policyControls': 'Steuerelemente des Auswahlbeispiels',
  'selectionDemo.serverControls': 'Steuerelemente der Serverauswahl',
  'selectionDemo.disabled': 'Deaktiviert',
  'organizationExample.organization': 'Organisation',
  'organizationExample.organizations': 'Organisationen',
  'organizationExample.name': 'Name',
  'organizationExample.status': 'Status',
  'organizationExample.ready': 'Bereit',
  'organizationExample.maintenance': 'Wartung',
  'organizationExample.allStatuses': 'Alle Status',
  'organizationExample.reset': 'Zurücksetzen',
  'organizationExample.submit': 'Senden',
  'organizationExample.required': 'Wählen Sie eine Organisation.',
  'organizationExample.rule': 'Wählen Sie eine bis drei Organisationen.',
  'organizationExample.help': 'Wählen Sie die Organisationen, die diese Richtlinie verwenden dürfen.',
  'organizationExample.about': 'Informationen zu Organisationszuweisungen',
  'organizationExample.selectRow': '{0} auswählen',
  'organizationExample.loadError': 'Organisationen konnten nicht geladen werden.',
  'organizationExample.refreshError':
    'Organisationen konnten nicht aktualisiert werden. Die zuvor geladenen Daten werden angezeigt.',
  'organizationExample.retry': 'Erneut versuchen',
  'organizationExample.maxOrganizations': 'Wählen Sie höchstens drei Organisationen.',
  'organizationExample.invalidSelection': 'Die Organisationsauswahl ist ungültig.',
  'policyExample.namespace': 'Namespace',
  'policyExample.namespaceHelp': 'Wählen Sie den Namespace, für den diese Richtlinie gilt.',
  'policyExample.saved': 'Richtlinie gespeichert.',
  'policyExample.saveError': 'Richtlinie konnte nicht gespeichert werden.',
  'policyExample.unresolvedKeyError': 'Einige Auswahlen konnten nicht aufgelöst und nicht gespeichert werden.',
  'policyExample.eligibilityWarning': 'Eine oder mehrere Organisationen nähern sich dem Auswahllimit.',

  'selectionDemo.asyncSubmit': 'Asynchrone Validierung und Pufferung beim Senden',
  'selectionDemo.asyncSubmitHelp':
    'Auswahlen werden bis zum Senden gepuffert. Danach läuft eine asynchrone Berechtigungsprüfung; Organization 4 (org-4) wird abgelehnt.',
  'selectionDemo.asyncChecking': 'Berechtigung wird geprüft…',
  'selectionDemo.asyncError': 'Organization 4 ist für diese Richtlinie nicht berechtigt.',
  'selectionDemo.asyncSubmitted': 'Gesendete Schlüssel',
  'selectionDemo.title': 'Datagrid-Auswahl',
  'selectionDemo.intro':
    'Wählen Sie stabile Ressourcen-IDs mit einem nativen Clarity-Datagrid in einem Angular-Formular.',
  'selectionDemo.multiple': 'Mehrfachauswahl',
  'selectionDemo.single': 'Einzelauswahl',
  'selectionDemo.policy': 'Validierung und toSignalForm',
  'selectionDemo.picker': 'Wiederverwendbare Organisationsauswahl',
  'selectionDemo.model': 'Vorlagengesteuertes Formular',
  'breadcrumbs.reference.items': 'Geordnete Orte; der letzte ist der aktuelle Text.',
  'breadcrumbs.reference.ariaLabel': 'Zugänglicher Navigationsname.',
  'breadcrumbs.reference.maxVisible':
    'Obergrenze einschließlich Wurzel und aktuellem Ort; mindestens zwei. Die Breite kann sie verringern.',
  'breadcrumbs.reference.linkTemplate': 'Eigener echter Link; $implicit ist der ursprüngliche Eintrag.',
  'breadcrumbs.reference.navigate': 'Gibt den ursprünglichen Vorfahren ohne Adresse bei Aktivierung aus.',
  'breadcrumbs.reference.id': 'Eindeutige Pfadkennung; leere Kennungen sind erlaubt.',
  'breadcrumbs.reference.label': 'Nichtleerer Anzeigetext.',
  'breadcrumbs.reference.href': 'Ziel-URL; für Aktionen weglassen.',
  'breadcrumbs.reference.context': 'Anzeigedetails; niemals als Ziel interpretiert.',
  'breadcrumbs.reference.bucket': 'Exakte, nichtleere Bucket-Kennung.',
  'breadcrumbs.reference.key':
    'Exakter Schlüssel; ein leeres Präfix bezeichnet die Bucket-Wurzel, andere Präfixe enden mit /, Objektschlüssel sind nichtleer.',
  'breadcrumbs.reference.kind': 'Explizite Ortsart.',
  'breadcrumbs.reference.rootPrefix': 'Erlaubte Wurzel mit abschließendem /; höhere Orte werden ausgeschlossen.',
  'breadcrumbs.reference.emptySegmentLabel': 'Vom Aufrufer übersetzte, nichtleere Bezeichnung leerer Segmente.',
  'breadcrumbs.reference.hrefFor':
    'Synchrone Zielfabrik für jeden Eintrag einschließlich des aktuellen. Rohschlüssel einmal kodieren.',
  'breadcrumbs.reference.fontSize':
    'Schriftgröße des Pfads; am Host oder Vorfahren setzen. Das Popover behält die Clarity-Standardtypografie.',
  'breadcrumbs.searchTitle': 'Vorfahren finden · 100 übergebene Orte',
  'breadcrumbs.searchDescription':
    'Details öffnen und wiederholte Namen nach Kontext oder Ebene filtern. Den Filter bei fehlenden Treffern löschen. Seitensprache, Schriftgröße und Breite ändern oder den Pfad ersetzen. Die lokale Filterung löst keine Navigation aus.',
  'breadcrumbStorage.title': 'Bucket- und Objektbrowser',
  'breadcrumbStorage.intro':
    'Erstellen Sie den Pfad aus dem aktuellen Bucket und dem exakten Routenschlüssel. Diese kontrollierten Backend-Beispieldaten benötigen kein Cloud-Konto.',
  'breadcrumbStorage.flow':
    'ListBuckets liefert Bucket-Namen. ListObjectsV2 liefert CommonPrefixes und Contents für das aktuelle Prefix; die Route liefert die Vorfahren ohne einzelne Anfragen.',
  'breadcrumbStorage.examples': 'Beispiele für Direktlinks',
  'breadcrumbStorage.invalid':
    'Routentyp, Schlüssel oder zulässiger Stamm ist ungültig. Setzen Sie das Beispiel zurück.',
  'breadcrumbStorage.children': 'Unterpräfixe und Objekte',
  'breadcrumbStorage.empty': 'Dieses Präfix hat keine untergeordneten Einträge.',
  'breadcrumbStorage.object': 'Objektdetails',
  'breadcrumbStorage.missing':
    'Für dieses Objekt gibt es keine Metadaten in den Beispieldaten. Ein erstellter Pfad beweist keine Existenz.',
  'breadcrumbStorage.scope':
    'rootPrefix begrenzt den erzeugten Pfad und die Callback-Positionen. Anwendung und Server verwalten Berechtigungen. Beispiellinks und Zurücksetzen wechseln den Bereich bewusst.',
  'breadcrumbStorage.state': 'Route, API-Antwort und erzeugte Einträge',
  'breadcrumbs.deep': 'Tiefe Pfade',
  'breadcrumbs.deepDescription':
    'Öffnen Sie die Details, um alle übergeordneten Orte zu erreichen. Ändern Sie Breite oder Schriftgröße.',
  'breadcrumbs.width': 'Containerbreite',
  'breadcrumbs.replace': 'Pfad ersetzen',
  'breadcrumbs.stationary': 'Die Objektliste bleibt beim Öffnen der Details an ihrer Position.',
  'breadcrumbs.title': 'Brotkrümelnavigation',
  'breadcrumbs.intro':
    'Erstellen Sie einen kurzen Pfad aus Anwendungsrouten und einem per HTTP gelieferten Entitätsnamen. Verwenden Sie Links für Ziele und Schaltflächen für Aktionen ohne Adresse. Die Schriftgröße lässt sich pro Instanz ändern; andere Pfade erben ihre Größe.',
  'breadcrumbs.spa': 'Datenbank · SPA-Links',
  'breadcrumbs.empty': 'Leere Pfade und einzelne Einträge',
  'breadcrumbs.apiTitle': 'Öffentliche API',
  'breadcrumbs.api':
    'items ist eine erforderliche unveränderliche Liste von BreadcrumbItem (id, label, optional href und context). ariaLabel ersetzt den lokalisierten Navigationsnamen. linkTemplate liefert echte SPA-Links; navigate gibt den ursprünglichen Vorfahren ohne Adresse aus. Der letzte Eintrag ist aktueller Text. Der Standardkontext enthält Anzeigepfad und Tiefe. Doppelte IDs, leere Beschriftungen und ungültige Ziele lösen Diagnosefehler aus. Setzen Sie --cll-breadcrumb-font-size am Host oder Vorfahren; standardmäßig gilt die Clarity-Inline-Typografie. maxVisible begrenzt die Anzeige standardmäßig auf vier Pfadeinträge; bei wenig Platz werden Vorfahren ausgeblendet. Die Details zeigen vollständige Namen und alle Vorfahren.',
  'breadcrumbs.loading': 'Server wird geladen…',
  'breadcrumbs.error': 'Server konnte nicht geladen werden. Laden Sie die Seite erneut.',
  'breadcrumbs.submissions': 'Formularübermittlungen:',

  'breadcrumbPreview.actionsDescription':
    'Verwenden Sie Schaltflächen für Orte im Arbeitsspeicher ohne URL, etwa Schritte in einem ungespeicherten Assistenten. Dieses Beispiel ändert nur die Auswahl und prüft, dass die Navigation das Formular nicht absendet. Hat ein Ort eine URL, verwenden Sie einen Link.',
  'breadcrumbPreview.font': 'Schriftgröße',
  'breadcrumbPreview.reset': 'Zurücksetzen',
  'breadcrumbPreview.native': 'Datenbank · normale Links',
  'breadcrumbPreview.actions': 'Adresslose Aktionen in einem Formular',
  'breadcrumbPreview.selected': 'Ausgewählter Ort:',
  'breadcrumbPreview.database': 'Datenbank',
  'breadcrumbPreview.servers': 'SQL-Server',
  'breadcrumbPreview.buckets': 'Buckets',
  'breadcrumbPreview.emptySegment': '(leeres Segment)',
  'keyValueRecipes.loadIncompatible': 'Inkompatible gespeicherte Werte laden',
  'keyValueRecipes.title': 'Editoren für Ihre Daten auswählen',
  'keyValueRecipes.keySelect': 'Schlüssel auswählen, Wert eingeben',
  'keyValueRecipes.keySelectHelp':
    'Beschränken Sie Schlüssel auf bekannte Optionen und geben Sie Werte als Freitext ein.',
  'keyValueRecipes.valueSelect': 'Schlüssel eingeben, Wert auswählen',
  'keyValueRecipes.valueSelectHelp': 'Wählen Sie einen gespeicherten Wert aus beschrifteten Optionen.',
  'keyValueRecipes.bothSelect': 'Schlüssel und Wert auswählen',
  'keyValueRecipes.bothSelectHelp': 'Konfigurieren Sie beide Felder unabhängig voneinander.',
  'keyValueRecipes.dependent': 'Abhängige Wertoptionen',
  'keyValueRecipes.dependentHelp':
    'Ein Schlüsselwechsel löscht den alten Wert. Wählen Sie einen Wert aus den neuen Optionen.',
  'keyValueRecipes.tags': 'Tags mit wiederholten Kategorien',
  'keyValueRecipes.tagsHelp':
    'Wiederholte Schlüssel sind erlaubt, doppelte Schlüssel-Wert-Paare nicht. Benutzerdefinierte Validatoren verhindern umgebende Leerzeichen.',
  'keyValueRecipes.schema': 'Typisierte Konfiguration',
  'keyValueRecipes.schemaHelp':
    'Suchen Sie einen unbenutzten Schlüssel. Werte behalten ihren Typ: Zeichenfolge, Zahl, Boolean oder Zeichenfolgenarray.',
  'keyValueRecipes.tagError': 'Keine Leerzeichen am Anfang oder Ende',
  'keyValueRecipes.arrayHelp': 'Ein Eintrag pro Zeile',
  'keyValueControl.rowPolicy':
    'Optionale Listen dürfen leer beginnen. Für ein Pflichtpaar eine leere Zeile initialisieren und minRows auf 1 setzen. Hinzufügen bleibt bei unvollständigen Zeilen verfügbar; Fehler erscheinen nach Fokusverlust oder Absenden.',
  'keyValueControl.statePolicy':
    'Disabled verhindert Interaktion und folgt den Ausschlussregeln von Angular-Formularen. Readonly behält Werte bei und erlaubt deren Ansicht. Beides ist möglich; Disabled hat Vorrang.',
  'keyValueControl.title': 'Liste als ein Formularsteuerelement binden',
  'keyValueControl.overview':
    'Mit cll-key-value-control bearbeiten Sie ein geordnetes Array. Bestehende FormArray-Anwendungen können weiterhin cll-key-value-inputs unten verwenden.',
  'keyValueControl.modelTitle': 'ngModel: bearbeiten und absenden',
  'keyValueControl.modelHelp':
    'Bearbeiten Sie Bezeichnungen, fügen Sie Zeilen hinzu oder löschen Sie sie und senden Sie das Formular ab. Leere Felder und doppelte Schlüssel verhindern das Absenden. Zurücksetzen stellt die ursprünglichen Werte wieder her; maximal drei Zeilen sind erlaubt.',
  'keyValueControl.reactiveTitle': 'Reactive Forms: beim Verlassen übernehmen',
  'keyValueControl.reactiveHelp':
    'Änderungen erreichen das typisierte FormControl erst, wenn der Fokus den gesamten Editor verlässt. Interne Fokuswechsel übernehmen nichts und markieren das Feld nicht als berührt. Zurücksetzen stellt den Standardwert wieder her. Das Deaktivieren des Editors deaktiviert dieses Formular mit nur einem Steuerelement und verhindert das Absenden.',
  'keyValueControl.facadeTitle': 'toSignalForm: beim Absenden übernehmen',
  'keyValueControl.facadeHelp':
    'Die Fassade beobachtet dieselbe FormGroup. Beim Absenden werden Änderungen vor der Validierung übernommen. Die Nutzdaten verwenden includeDisabled: false; schreibgeschützte Bezeichnungen bleiben enthalten. Mindestens eine Zeile ist erforderlich.',
  'keyValueControl.labels': 'Bezeichnungen',
  'keyValueControl.reset': 'Zurücksetzen',
  'keyValueControl.disabled': 'Deaktiviert',
  'keyValueControl.readonly': 'Schreibgeschützt',
  'keyValueControl.value': 'Wert des Formularfelds',
  'keyValueControl.state': 'Formularstatus',
  'keyValueControl.payload': 'Gesendete Nutzdaten',
  'keyValueControl.invalid': 'Korrigieren Sie die Validierungsfehler vor dem Speichern.',
  'keyValueControl.pending': 'Validierung läuft. Senden Sie das Formular danach erneut ab.',
  'keyValueControl.legacy': 'Zeilensteuerelemente mit FormArray verwalten',
  'keyValueControl.api':
    'Binden Sie KeyValueEntry[] mit ngModel oder FormControl. label und helper liefern barrierefreie Texte; minRows und maxRows begrenzen die Zeilenzahl; uniqueKeys ist standardmäßig true. readonly behält den Wert im Formular. Das Formular steuert Deaktivierung und Pflichtfeldprüfung.',
  'docsLearn.resourceTitle': 'Daten bei Signaländerungen laden',
  'docsLearn.basics': 'Grundlagen',
  'docsLearn.recipes': 'Praktische Beispiele',
  'docsLearn.localState': 'Lokaler Zustand',
  'docsLearn.nested': 'Verschachtelte Ressourcen',
  'docsLearn.reference': 'Referenz',
  'docsLearn.gridTitle': 'Servergesteuertes Datagrid ausprobieren',
  'docsLearn.gridIntro':
    'dgState bereitet Clarity-Datagrid-Ereignisse für Serveranfragen auf, verzögert Filteränderungen und kann doppelte Zustände überspringen.',
  'docsLearn.gridTry':
    'Filter oder Seite ändern, dann aktualisieren. Die Vorschau ruft randomuser.me auf; die Gesamtzahl ist simuliert.',
  'docsLearn.gridModel':
    'Das Grid liefert Zustand; dgState verzögert Filteränderungen um 500 ms. switchMap ersetzt die vorherige Anfrage. Aktualisieren hat einen eigenen Auslöser.',
  'docsLearn.resourceModel':
    'Im Quellcode gelesene Signale werden Abhängigkeiten. Beim Standardverhalten switch beendet eine Änderung das vorherige Abonnement und startet einen neuen Lesevorgang. Jede Ressource besitzt ihren eigenen Wert.',
  'docsLearn.computedTitle': 'Ihr erster asynchron abgeleiteter Wert',
  'docsLearn.computedModel':
    'Klicken Sie, um die Eingabe zu ändern. Nach 300 ms wird der Wert zu Eingabe × 10. computedAsync liefert ein Wertsignal, keine Ressourcen-Lade- oder Fehlersignale. Der Timer simuliert asynchrone Arbeit.',
  'docsLearn.nextValue': 'Nächster Wert',

  'queryDocs.cache': 'Cache-Aktualität und Aktualisierung',
  'queryDocs.cacheIntro':
    'Ein Abfrageschlüssel bezeichnet gemeinsame Daten innerhalb eines QueryClient. Aktualität, laufende Anfragen und Beobachterlebensdauer beantworten unterschiedliche Fragen.',
  'queryDocs.chooseComputed':
    'Für einen asynchron abgeleiteten Wert, wenn ein Wert-Signal genügt. Verwenden Sie computed() für synchrone Ableitungen.',
  'queryDocs.chooseMutation':
    'Für ausdrücklich ausgelöste Schreibvorgänge auf dem Server. Ein Abfrageschlüssel ist nicht erforderlich; ergänzen Sie Invalidierungstags, wenn andere Ansichten aktualisiert werden müssen.',
  'queryDocs.chooseObservable':
    'fetchQueryObservable liefert einen endlichen Cache-Lesezugriff in einem RxJS-Ablauf; observeQueryObservable liefert gemeinsame Cache-Snapshots und besitzt einen Beobachter.',
  'queryDocs.chooseQuery':
    'Verwenden Sie einen Beobachter für einen gemeinsam zwischengespeicherten Lesezugriff. Eine Antwort mit einem Array bleibt eine einzelne Abfrage.',
  'queryDocs.chooseResource':
    'Für unabhängigen asynchronen Zustand, lokale Überschreibungen oder Streams ohne gemeinsamen schlüsselbasierten Cache.',
  'queryDocs.choosing': 'Eine asynchrone API wählen',
  'queryDocs.choosingIntro':
    'Wählen Sie nach Vorgang und Zustandsverantwortung. Eine Aktualisieren-Schaltfläche liest weiterhin Daten; ein Klick macht einen Vorgang nicht zur Mutation.',
  'queryDocs.clientReference':
    'QueryClient verwaltet gemeinsame Einträge. fetchQuery liest Daten; invalidateTags markiert Abhängigkeiten als veraltet und aktualisiert aktive Einträge; removeQueries entfernt passende Einträge. Parameter und Adapter stehen in den öffentlichen Quellverträgen.',
  'queryDocs.defaults':
    'Standardwerte: staleTime = 0; gcTime = 300,000 ms. Polling, Wiederholungen, Zeitlimits und Aktualisierung bei Fokus oder Wiederverbindung sind ohne Konfiguration deaktiviert.',
  'queryDocs.devtools': 'Abfragewerkzeuge',
  'queryDocs.excerpt':
    'Auszug aus Komponentenfeldern. Importieren Sie den Dienst und die Definitionen oben; die Mutationsdemo zeigt den vollständigen Ablauf mit Tabelle und Zusammenfassung.',
  'queryDocs.fetching': 'Daten laden · queryResource',
  'queryDocs.freshness':
    'staleTime misst die Aktualität seit der letzten erfolgreichen Antwort. Nach Ablauf gelten Daten als veraltet; der Ablauf allein startet keine Anfrage.',
  'queryDocs.independent': 'Unabhängige Lesezugriffe · queryResources',
  'queryDocs.independentClocks':
    'Beide Zeiträume sind unabhängig: Ungenutzte Daten können noch aktuell sein und aktive Daten veraltet. Zurückkehrende Beobachter können aufbewahrte Daten wiederverwenden.',
  'queryDocs.invalidation':
    'Erfolgreiche Schreibvorgänge invalidieren ausgewählte Tags. Aktive Abfragen laden neu; inaktive Einträge gelten als veraltet. Die Invalidierung löscht keine Daten.',
  'queryDocs.keyIdentity':
    'Nehmen Sie alle antwortverändernden Parameter und den Berechtigungsbereich in den Schlüssel auf. Erfassen Sie reaktive Werte einmal und verwenden Sie denselben Stand in Schlüssel und Loader.',
  'queryDocs.keys': 'Schlüssel und Invalidierung',
  'queryDocs.keysIntro':
    'Schlüssel identifizieren Daten. Tags beschreiben, welche gespeicherten Lesezugriffe ein erfolgreicher Schreibvorgang betrifft. Sie haben unterschiedliche Aufgaben.',
  'queryDocs.organization': 'Abfragen organisieren',
  'queryDocs.organizationIntro':
    'Extrahieren Sie Definitionen, wenn mehrere Verbraucher dieselben Daten benötigen. Transport gehört in team.service.ts, Identität und Tags in team.queries.ts und Beobachter zu ihren Verbrauchern.',
  'queryDocs.overview': 'Überblick',
  'queryDocs.overviewIntro':
    'Serverzustand sind Daten, die einem Server gehören. Diese Werkzeuge laden sie, teilen Lesezugriffe zwischen Komponenten und synchronisieren zwischengespeicherte Ansichten nach Schreibvorgängen.',
  'queryDocs.overviewRead':
    'Laden Sie ein Team, zeigen Sie seine Daten an, ändern Sie die ausgewählte ID und beheben Sie Fehler.',
  'queryDocs.overviewWrite':
    'Speichern Sie einen Teamnamen, beobachten Sie Warte- und Fehlerzustände und aktualisieren Sie danach betroffene Cache-Ansichten.',
  'queryDocs.prerequisites':
    'Vorausgesetzt werden Angular-Komponenten und Signals. Lernen Sie zuerst die Abfrage kennen, bevor Sie Cache-Richtlinien wählen oder eine Funktion organisieren.',
  'queryDocs.reference': 'API-Referenz',
  'queryDocs.referenceIntro':
    'Hier finden Sie Signaturen und genaue Zustands- und Optionstabellen. Folgen Sie den Anleitungen für Erklärungen oder praktische Aufgaben.',
  'queryDocs.refreshControls':
    'reload() startet eine Hintergrundaktualisierung und gibt einen booleschen Wert zurück. execute() liefert eine Promise für einen neuen Lesezugriff. Beide umgehen bereits geladene Daten und teilen gültige laufende Anfragen.',
  'queryDocs.retention':
    'gcTime steuert die Aufbewahrung nach dem Ende des letzten Beobachters. Die Bereinigung wartet auf laufende Anfragen. Aktive Beobachter behalten ihre Daten.',
  'queryDocs.saving': 'Änderungen speichern · mutateResource',
  'queryDocs.tagIdentity':
    'Ein Tag ist ein Objekt mit type und optional scope/id. Die Mutation wählt passende Abfragetags; ein fehlender scope bedeutet nicht alle Bereiche.',
  'queryDocs.triggers':
    'Veraltete Daten können beim erneuten Beobachten aktualisiert werden. Manuelle Aktualisierung und Invalidierung fordern neue Daten an; Polling sowie Fokus- und Verbindungswiederherstellung müssen konfiguriert werden.',
  'queryDocs.writeBoundary':
    'Nach einem erfolgreichen Schreibvorgang kann die Cache-Synchronisierung fehlschlagen. Prüfen Sie invalidationError und aktualisieren Sie Lesezugriffe; wiederholen Sie den erfolgreichen Schreibvorgang nicht zur Cache-Reparatur.',
  'queryLearn.collectionExplain':
    'Wählen Sie beide IDs, kehren Sie die Reihenfolge um und leeren Sie die Auswahl. Beibehaltene Schlüssel behalten ihre Beobachter; entfernte Elemente geben sie frei. Jede Zeile besitzt eigene Lade-, Fehler- und Aktualisierungszustände.',
  'queryLearn.collectionIntro':
    'Verwenden Sie queryResource, wenn eine Anfrage eine Liste liefert. Verwenden Sie queryResources, wenn eine veränderliche Sammlung eine eigene Abfrage pro Element benötigt.',
  'queryLearn.fixture':
    'Dieses vollständige Beispiel simuliert Serverlatenz und Fehler mit einem lokalen Timer. Öffnen Sie TypeScript zum Kopieren; HTML zeigt dasselbe kompilierte Template.',
  'queryLearn.httpSetup':
    'Stellen Sie für HTTP HttpClient in app.config.ts bereit und ersetzen Sie den simulierten Loader durch http.get<Team>(url) mit erfasster ID. Der Root-Client benötigt keine weitere Registrierung.',
  'queryLearn.readError':
    'Der Lesezugriff ist fehlgeschlagen. Deaktivieren Sie den simulierten Fehler und aktualisieren Sie erneut.',
  'queryLearn.readExplain':
    'key benennt Daten; loader lädt sie. In der Definition gelesene Signals wählen die Daten aus. value() liefert das Ergebnis; isInitialLoading() bezeichnet Laden ohne Daten.',
  'queryLearn.readExplainTitle': 'Den ersten Lesezugriff verstehen',
  'queryLearn.readIntro':
    'queryResource lädt Daten und stellt Ergebnis, Ladezustand und Fehler als Angular-Signals bereit. Komponenten mit demselben Schlüssel teilen Cache-Daten und eine laufende Anfrage.',
  'queryLearn.readSteps':
    'Laden Sie Team A, wählen Sie Team B und aktualisieren Sie. Aktivieren Sie den Fehler und aktualisieren Sie erneut: Das Team bleibt sichtbar. Deaktivieren Sie den Fehler und aktualisieren Sie zur Wiederherstellung.',
  'queryLearn.readTitle': 'Ihre erste Abfrage',
  'queryLearn.refreshExplain':
    'isRefreshing() bedeutet einen Lesezugriff bei weiterhin sichtbaren bisherigen Daten. error() liefert den Fehler; isRefreshError() unterscheidet Fehler mit aufbewahrten Daten.',
  'queryLearn.saved': 'Gespeichert',
  'queryLearn.simulateFailure': 'Fehler simulieren',
  'queryLearn.teamA': 'Team A',
  'queryLearn.teamB': 'Team B',
  'queryLearn.writeError':
    'Speichern fehlgeschlagen. Ihre Eingabe bleibt erhalten; deaktivieren Sie den simulierten Fehler und speichern Sie erneut.',
  'queryLearn.writeExplain':
    'mutate(args) übermittelt den Wert und liefert eine Promise. isLoading() steuert die Warteanzeige; error() meldet Schreibfehler. Beginnen Sie ohne Tags; ergänzen Sie sie für die Aktualisierung gespeicherter Lesezugriffe.',
  'queryLearn.writeExplainTitle': 'Den ersten Speichervorgang verstehen',
  'queryLearn.writeIntro':
    'mutateResource führt beim Aufruf von mutate() einen Schreibvorgang auf dem Server aus. Signals für laufende Vorgänge, Ergebnisse und Fehler ermöglichen passende Formularreaktionen.',
  'queryLearn.writeSteps':
    'Geben Sie einen Namen ein und speichern Sie. Aktivieren Sie den Fehler und speichern Sie erneut; deaktivieren Sie ihn dann und wiederholen Sie. Während eines Schreibvorgangs sperrt das Formular die Übermittlung.',
  'queryLearn.writeTitle': 'Ihr erster Speichervorgang',
  'toSignalForm.savedProfile': 'Gespeichertes Profil',
  'queryResource.projectRevision': 'Antwortversion',
  'queryResource.activeUser': 'Aktueller Benutzer',
  'queryResource.engineLabel': 'Engine',
  'queryResource.computeLabel': 'Rechenressourcen',
  'queryOwnership.title': 'Schlüssel und Tags pro Domäne',
  'queryOwnership.definitions':
    'Beobachter bleiben in Komponenten. Vollständige Abfragedefinitionen und Tag-Fabriken kommen aus der zuständigen Domäne. Schlüssel enthalten den Gültigkeitsbereich und alle Parameter, die die Antwort beeinflussen.',
  'queryOwnership.refactoring':
    'Verwenden Sie gemeinsame Exporte statt wiederholter Zeichenfolgen. Suchen Sie vor Änderungen oder Löschungen alle Referenzen, stimmen Sie sich mit der zuständigen Domäne ab und prüfen Sie betroffene Lese- und Schreibvorgänge.',
  'queryOwnership.noCache':
    'Schlüssel identifizieren auch gemeinsame Anfragen und Zustände. staleTime: 0 markiert Daten als veraltet; gcTime: 0 entfernt ungenutzte Einträge nach Abschluss der Anfragen. Für unabhängigen Zustand ohne Schlüssel resourceAsync verwenden. Mutationen benötigen keinen Schlüssel.',
  'queryOwnership.naming':
    'invalidateTags akzeptiert ein Array oder einen nur bei Erfolg ausgeführten (result, args)-Callback. [] überspringt die Invalidierung.',
  'queryOwnership.journey':
    'Mitglieder hinzufügen: Tabelle und Zusammenfassung teilen eine Anfrage pro Aktualisierung. Zusammenfassung schließen, erneut hinzufügen und wieder öffnen. Daten und Anfragezahl von Team B bleiben unverändert.',
  'queryOwnership.closeSummary': 'Zusammenfassung schließen',
  'queryOwnership.openSummary': 'Zusammenfassung öffnen',
  'queryOwnership.summary': 'Zusammenfassung Team A',
  'queryOwnership.teamAReads': 'Anfragen Team A',
  'queryOwnership.otherScope': 'Mitglieder Team B (anderer Bereich)',
  'queryOwnership.teamBReads': 'Anfragen Team B',
  'header.selectLanguage': 'Sprache auswählen',
  'header.home': 'Startseite von ngx-lift und clr-lift',
  'header.openGitHub': 'Auf GitHub öffnen',
  'header.codeLicensed': 'Code lizenziert unter',
  'nav.signalUtils': 'Signal-Utilities',
  'nav.queryMutation': 'Abfragen und Serverzustand',
  'nav.operators': 'Operatoren',
  'nav.interceptors': 'Interzeptoren',
  'nav.validators': 'Validatoren',
  'nav.pipes': 'Pipes',
  'nav.utilities': 'Dienstprogramme',
  'nav.components': 'Komponenten',
  'nav.pageContainer': 'Seiten-Container',
  'nav.timelineWizard': 'Timeline-Assistent',
  'nav.alert': 'Alert',
  'nav.multiAlerts': 'Alerts (Mehrfach)',
  'nav.callout': 'Callout',
  'nav.spinner': 'Spinner',
  'nav.toast': 'Toast',
  'nav.tooltip': 'Tooltip',
  'nav.themeToggle': 'Theme-Umschalter',
  'nav.dateTimePicker': 'Datum- und Uhrzeitauswahl',
  'dateTimeDemo.overview':
    'Planen Sie eine einmalige Aktion. Geben Sie Datum und Uhrzeit in der Zeitzone des Browsers oder in UTC ein. Das Formular speichert den UTC-Zeitpunkt und die für die Eingabe verwendete Zeitzone.',
  'dateTimeDemo.immediate': 'Sofort mit ngModel aktualisieren',
  'dateTimeDemo.blur': 'Beim Verlassen der Auswahl übernehmen',
  'dateTimeDemo.submit': 'Mit toSignalForm beim Absenden übernehmen',
  'dateTimeDemo.runAt': 'Einmal ausführen',
  'dateTimeDemo.owner': 'Formularwert:',
  'dateTimeDemo.mode': 'Zeitbezug',
  'dateTimeDemo.local': 'Zeitzone des Browsers',
  'dateTimeDemo.bounds': 'Planungszeitraum',
  'dateTimeDemo.standardWindow': 'Standardzeitraum',
  'dateTimeDemo.laterWindow': 'Späterer Zeitraum',
  'dateTimeDemo.showSeconds': 'Sekunden anzeigen',
  'dateTimeDemo.empty': 'Kein Datum und keine Uhrzeit ausgewählt',
  'dateTimeDemo.noBounds': 'Keine Grenzen',
  'dateTimeDemo.readonly': 'Schreibgeschützt',
  'dateTimeDemo.enable': 'Feld aktivieren',
  'dateTimeDemo.disable': 'Feld deaktivieren',
  'dateTimeDemo.saved': 'Übermittelt:',
  'dateTimeDemo.blurHint':
    'Der früheste und der späteste Zeitpunkt sind eingeschlossen und gelten in der unten angegebenen Zeitzone. Das Formular wird beim Verlassen der Auswahl aktualisiert.',
  'dateTimeDemo.submitHint':
    'Eine eindeutige Eingabe wird beim Absenden in das Formular übernommen. Eine nicht existierende oder mehrdeutige Zeit verhindert das Speichern.',
  'nav.fileReader': 'Dateileser',
  'nav.keyValueInputs': 'Schlüssel-Wert-Eingaben',
  'nav.statusIndicator': 'Statusanzeige',
  'nav.idleDetection': 'Inaktivitätserkennung',
  'nav.certificate': 'Zertifikats-Viewer',
  'nav.datagrid': 'Datengitter',
  'nav.byteConverter': 'Byte-Konverter',
  'nav.mask': 'Maske',
  'nav.arrayJoin': 'Array-Verbindung',
  'nav.range': 'Bereich',
  'nav.isHttps': 'Ist Https',
  'nav.differenceInDays': 'differenceInDays',
  'home.start': 'Erste Schritte',
  'home.prerequisite':
    'Diese Anleitung gilt für Angular 21. Beginnen Sie in einer vorhandenen eigenständigen Angular-Anwendung.',
  'home.ngxLift.setup':
    'Installieren Sie ngx-lift und wählen Sie eine Aufgabe. HTTP-Beispiele benötigen provideHttpClient(); lokale Signal- und Timer-Beispiele nicht.',
  'home.clrLift.setup':
    'Fügen Sie das Clarity-Stylesheet global hinzu und importieren Sie die verwendeten eigenständigen Komponenten. Beginnen Sie mit dem Alert unten und folgen Sie dann einem Komponenten-Tutorial.',
  'home.ngxLift.title': 'ngx-lift',
  'home.ngxLift.subtitle': 'Verbessern Sie Ihren <code>modern</code> Angular Entwicklungs-Workflow',
  'home.ngxLift.supportMatrix': 'Versionsunterstützungsmatrix',
  'home.ngxLift.thVersion': 'Version ngx-lift',
  'home.ngxLift.thNgVersion': 'Angular Version',
  'home.ngxLift.utilityTitle': 'Hilfsfunktionen',
  'home.ngxLift.utilityDesc': 'Umfassende Utility-Funktionen zur Beschleunigung gemeinsamer Entwicklungsaufgaben',
  'home.ngxLift.rxjsTitle': 'RxJS-Operatoren',
  'home.ngxLift.rxjsDesc':
    'Spezialisierte Operatoren, die komplexe reaktive Operationen vereinfachen und die Code-Wartung verbessern',
  'home.ngxLift.signalTitle': 'Signal Versorgungsbetriebe',
  'home.ngxLift.signalDesc': 'Leistungsstarke signalbasierte Dienstprogramme, die Angular Signals API ergänzen',
  'home.clrLift.title': 'clr-lift',
  'home.clrLift.subtitle':
    'Erweiterung des Clarity-Designsystems um wiederverwendbare Komponenten, Utilities und Operatoren',
  'home.clrLift.supportMatrix': 'Versionsunterstützungsmatrix',
  'home.clrLift.thVersion': 'Version clr-lift',
  'home.clrLift.thNgVersion': 'Angular Version',
  'home.clrLift.utilitiesTitle': 'Versorgungsbetriebe',
  'home.clrLift.utilitiesDesc':
    'Spezialisierte Dienstprogramme für Clarity Komponenten, die gemeinsame Aufgaben und Operationen vereinfachen, bietet eine nahtlose Entwicklungserfahrung',
  'home.clrLift.rxjsTitle': 'RxJS-Operatoren',
  'home.clrLift.rxjsDesc':
    'Verbesserte RxJS-Operatoren, die die Clarity-Funktionalität erweitern. Der <code>dgState</code>-Operator optimiert das Datagrid State Management und bietet einen intuitiven und effizienten Ansatz für die Arbeit mit Clarity-Datagrids.',
  'home.clrLift.componentsTitle': 'Bestandteile',
  'home.clrLift.componentsDesc':
    'Produktionsfertige Komponenten auf dem Clarity Design System, einschließlich Toast-Benachrichtigungen, Alarme, Callouts, Seitencontainer, Themen-Toggle und mehr',
  'home.clrLift.tipPeer':
    'In einigen Fällen <strong>Kraftinstallation</strong> kann erforderlich sein, wenn &#64;clr/angulars Peer-Abhängigkeiten eine andere angeben Angular Version als Ihr Projekt.',
  'home.clrLift.tipSkipLib':
    'Wenn Sie die neueste Angular-Version nicht verwenden, sollten Sie <code>skipLibCheck: true</code> in tsconfig.json einstellen, um mögliche Baufehler zu vermeiden.',
  'home.clrLift.tipIcon':
    'Stellen Sie sicher, dass Clarity-Symbole korrekt mit <code>ClarityIcons.addIcons(...)</code> importiert werden.',
  'common.examples': 'Beispiele',
  'common.apiReference': 'API-Referenz',
  'common.overview': 'Übersicht',
  'common.parameters': 'Parameter',
  'common.returns': 'Rückgabewert',
  'rockStar.todayIs': 'Heute ist',
  'rockStar.whoIsStar': 'Wer ist unser heutiger Rockstar?',
  'rockStar.unveil': 'Enthüllung',
  'common.signature': 'Signatur',
  'common.description': 'Beschreibung',
  'common.clear': 'Leeren',
  'common.basicUsage': 'Grundlegende Verwendung',
  'common.inputs': 'Eingaben (Inputs)',
  'common.outputs': 'Ausgaben (Outputs)',
  'common.type': 'Typ',
  'common.default': 'Standard',
  'common.contentProjection': 'Content-Projektion',
  'common.example': 'Beispiel',
  'common.example1': 'Beispiel 1: Grundlegende Verwendung',
  'common.example2': 'Beispiel 2: Mit RxJS-Pipe-Operator',
  'common.example3': 'Beispiel 3: Asynchronen Code handhaben',
  'common.example4': 'Beispiel 4: Entkoppelter Injector',
  'common.methods': 'Methoden',
  'common.selector': 'Selektor',
  'common.behaviors': 'Verhalten / Strategien',
  'common.behavior': 'Verhalten',
  'common.features': 'Funktionen',
  'common.properties': 'Eigenschaften',
  'common.validationErrors': 'Validierungsfehler',
  'common.usageNotes': 'Hinweise zur Verwendung',
  'common.liveDemo': 'Live-Demo',
  'common.required': 'Erforderlich',
  'common.refresh': 'Aktualisieren',
  'common.firstName': 'Vorname',
  'common.lastName': 'Nachname',
  'common.email': 'E-Mail',
  'common.gender': 'Geschlecht',
  'common.male': 'Männlich',
  'common.female': 'Weiblich',
  'common.name': 'Name',
  'common.noDataFound': 'Keine Daten gefunden',
  'common.noItems': 'Keine Elemente',
  'common.paginationOf': '{0} - {1} von {2} Elementen',
  'common.seeUiBehavior': 'Klicken, um UI-Verhalten anzuzeigen',
  'filterUsers.selectGender': 'Geschlecht auswählen, um Benutzer zu laden',
  'fileReader.file': 'Datei',
  'fileReader.readSuccess': 'Dateiinhalt wurde erfolgreich gelesen',
  'fileReader.submitAndLog': 'Protokoll der Konsole abschicken und anzeigen',
  'fileReader.caBundle': 'CA Bundle',
  'fileReader.showCertificate': 'Zertifikat anzeigen:',
  'fileReader.exceedLimit': 'Überschreitet die maximale Dateigröße ({0} MB).',
  'multiAlerts.addLongUrl': 'Warnung mit langer URL hinzufügen',
  'multiAlerts.addStandard': 'Standard-Alarm hinzufügen',
  'multiAlerts.addInlineBtn': 'Alarm mit Inline-Button hinzufügen',
  'multiAlerts.addAction': 'Alarm mit Aktion hinzufügen',
  'multiAlerts.clearAll': 'Alle Warnungen löschen',
  'toast.successBtn': 'Erfolg Toast',
  'toast.infoBtn': 'Info Toast',
  'toast.errorBtn': 'Fehler Toast',
  'toast.warningBtn': 'Warnung Toast',
  'idleDetection.startSimulation': 'Schnelle Simulation starten (3s Idle)',
  'idleDetection.stopSimulation': 'Simulation stoppen',
  'idleDetection.simActive': 'Simulation aktiv:',
  'idleDetection.sessionStatus': 'Status:',
  'idleDetection.totalTimeouts': 'Gesamtzeiträume:',
  'idleDetection.yes': 'Nein',
  'idleDetection.no': 'Nein',
  'resourceAsync.userN': 'Benutzer {0}',
  'resourceAsync.reload': 'Neu laden',
  'resourceAsync.regUsernamePlaceholder': 'Benutzername eingeben (3-20 Zeichen)',
  'resourceAsync.regUsernameError': 'Benutzername muss 3-20 Zeichen sein',
  'resourceAsync.regEmailPlaceholder': 'Geben Sie Ihre E-Mail',
  'resourceAsync.regEmailError': 'Bitte geben Sie eine gültige Email ein',
  'resourceAsync.regPasswordPlaceholder': 'Passwort eingeben (min 8 Zeichen)',
  'resourceAsync.regPasswordError': 'Passwort muss mindestens 8 Zeichen sein',
  'resourceAsync.loadingTodo': 'Todo wird geladen...',
  'resourceAsync.loadTodo': 'Todo laden',
  'resourceAsync.saving': 'Speichern...',
  'resourceAsync.resetFromServer': 'Vom Server zurücksetzen',
  'resourceAsync.loadUserCacheFirst': 'Benutzer laden (Cache-First)',
  'resourceAsync.fromCache': 'Aus Cache',
  'resourceAsync.updating': 'Aktualisieren...',
  'resourceAsync.loadCounter': 'Lastzähler',
  'resourceAsync.unsavedChanges': 'Nicht gespeicherte Änderungen - Zähler wurde lokal verändert',
  'resourceAsync.saveToServer': 'Auf Server speichern',
  'resourceAsync.discardChanges': 'Änderungen verwerfen',
  'playground.beginner': 'Anfänger',
  'playground.intermediate': 'Fortgeschritten',
  'playground.advanced': 'Experte',
  'playground.copy': 'Kopieren',
  'playground.copied': 'Kopiert',
  'playground.viewCode': 'Code anzeigen',
  'playground.hideCode': 'Code ausblenden',
  'playground.stackedLayout': 'Gestapeltes Layout',
  'playground.splitLayout': 'Nebeneinander-Layout',
  'inspector.liveState': 'Live-Signalzustand',
  'inspector.rawJson': 'Rohes Zustands-JSON',
  'inspector.hideJson': 'JSON ausblenden',
  'mergeFrom.overview':
    'Die <code>mergeFrom</code>-Funktion kombiniert die Werte von Observables oder Signals und sendet den neuesten Wert. Sie ermöglicht zudem die Modifikation des gesendeten Werts mithilfe von RxJS-Operatoren vor der Ausgabe. Obwohl sie ähnlich wie <code>merge()</code> ist, berücksichtigt sie auch Signals. <code>mergeFrom</code> ist wie <code>combineFrom</code>, aber anstatt einen kombinierten Wert auszusenden, sendet sie den neuesten ausgesendeten Wert mithilfe des Merge-Operators anstelle von combineLatest.',
  'mergeFrom.example1Desc': 'Mehrere Signals oder Observables zusammenführen:',
  'mergeFrom.example2Desc': 'RxJS-Pipe-Operatoren übergeben, um die emittierten Werte zu manipulieren:',
  'mergeFrom.example3Desc':
    'Verwenden Sie die Option <code>startWith</code> oder <code>initialValue</code>, um asynchrone Observables zu handhaben:',
  'mergeFrom.example4Desc':
    'Übergeben Sie einen benutzerdefinierten <code>Injector</code> über das Options-Objekt, um ein zusammengeführtes Signal außerhalb eines Injection Contexts zu erstellen:',
  'mergeFrom.apiSummary':
    'Kombiniert mehrere Observables oder Signals in eine einzelne Signal, die den neuesten Wert aus einer Quelle ausgibt, ähnlich wie <code>merge</code>, aber mit Signal-Unterstützung.',
  'mergeFrom.paramSources':
    'Ein Objekt oder Array von Observables oder Signals zum Zusammenführen. Wenn ein Objekt bereitgestellt wird, wird das Ergebnis ein Objekt mit den gleichen Schlüsseln sein.',
  'mergeFrom.paramOperator':
    'Ein RxJS Rohrbediener, um die emittierten Werte zu manipulieren, bevor sie emittiert werden.',
  'mergeFrom.paramOptions': 'Konfigurationsoptionen einschließlich initialValue und Injektor.',
  'mergeFrom.returnsDesc': 'Ein Signal, das den kombinierten/zusammengefügten Wert als Quellen emittiert.',
  'toSignalForm.pageTitle': 'Reaktive Form Signals & Bindungen (toSignalForm)',
  'toSignalForm.bannerTitle': 'Angular Reactive Forms mit modernen Signals verbinden',
  'toSignalForm.bannerDesc':
    '<code>toSignalForm</code> umschließt standardmäßige Angular-<code>FormGroup</code>-Instanzen mit reaktiven Signalen, deklarativen Bindungen (<code>bindIf</code>, <code>bindDisabled</code>), Kreuzkontrollen-Validierung und gesanitierten Submit-Werten (<code>submitValue</code>) – wobei die 100 % Kompatibilität mit Clarity-Form-Containern und Angular-Validierern gewahrt bleibt.',
  'toSignalForm.quickTitle': 'Stufe 1: Schnellstartformular Signals',
  'toSignalForm.quickBadge': '30-Sekunden Hello World',
  'toSignalForm.quickDesc':
    'Lernen Sie die Grundlagen: FormGroup mit toSignalForm umhüllen, Werte reaktiv über Signale auslesen und Aktionen mit sf.invalid() deaktivieren.',
  'toSignalForm.username': 'Benutzername',
  'toSignalForm.usernamePlaceholder': 'Mindestens 3 Zeichen',
  'toSignalForm.usernameRequired': 'Benutzername ist erforderlich.',
  'toSignalForm.usernameMinLength': 'Muss mindestens 3 Zeichen lang sein.',
  'toSignalForm.email': 'E-Mail-Adresse',
  'toSignalForm.emailPlaceholder': 'name@domain.com',
  'toSignalForm.emailRequired': 'E-Mail ist erforderlich.',
  'toSignalForm.emailInvalid': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
  'toSignalForm.receiveUpdates': 'E-Mail-Benachrichtigungen erhalten',
  'toSignalForm.saveProfile': 'Profil speichern',
  'toSignalForm.reset': 'Zurücksetzen',
  'toSignalForm.quickFormState': 'Signalzustand des Schnellformulars',
  'toSignalForm.quickFormStateDesc': 'Signals synchron aktualisieren, wie Sie in das Formular oben eingeben',
  'toSignalForm.enterpriseTitle': 'Stufe 2: Enterprise-Showcase - Cloud-Datenbankbereitstellung',
  'toSignalForm.enterpriseBadge': 'Vollständige Praxis-Spezifikation',
  'toSignalForm.enterpriseDesc':
    'Komplexe Feldverfügbarkeit, asynchrone Knotenprüfung via resourceAsync, kaskadierende Versionsänderungen und Skalierungssperren.',
  'toSignalForm.enterpriseState': 'Enterprise-Formular Live Signals',
  'toSignalForm.enterpriseStateDesc':
    'Verfolgt Formularvalidierung, Skalierungssperren und Backend-Bereitstellungsstatus in Echtzeit',
  'toSignalForm.region': 'Bereitstellungsregion / Appliance',
  'toSignalForm.regionSelect': 'Zielregion auswählen...',
  'toSignalForm.regionUSWest': 'US West (Cloud v2 - Multi-Zone HA unterstützt)',
  'toSignalForm.regionApEast': 'Asien-Pazifik (Regional Cloud - Multi-Zone HA für PG und MySQL)',
  'toSignalForm.regionEuCentral': 'Europa Zentral (Region Legacy - Nur eine einzige Zone)',
  'toSignalForm.regionRequired': 'Bereitstellungsregion ist erforderlich.',
  'toSignalForm.regionHelper': 'Prüft regionale Appliance-Funktionen asynchron über <code>computedAsync</code>.',
  'toSignalForm.multiZoneSupported': '✓ Multi-Zone-HA unterstützt',
  'toSignalForm.singleZoneOnly': 'Nur Einzelzone (HA gesperrt)',
  'toSignalForm.engine': 'Datenbank-Engine',
  'toSignalForm.enginePostgres': 'PostgreSQL',
  'toSignalForm.engineMysql': 'MySQL',
  'toSignalForm.engineSqlServer': 'SQL Server',
  'toSignalForm.engineRequired': 'Datenbank-Engine ist erforderlich.',
  'toSignalForm.engineHelper': 'Optionen unten werden reaktiv aus <code>sf.fields.engine.value</code> abgeleitet.',
  'toSignalForm.haTopology': 'Multi-Zone HA Topologie',
  'toSignalForm.haCrossAz': 'Gebietsübergreifende Verfügbarkeitszone',
  'toSignalForm.haDedicated': 'Dedizierte Anti-Affinität Hosts',
  'toSignalForm.haRequired': 'HA Topologie ist erforderlich.',
  'toSignalForm.haHelper': 'Dynamisch montiert von <code>sf.bindIf(isMultiZoneSupported, ...)</code>.',
  'toSignalForm.replicaCount': 'Replica Knotenzahl',
  'toSignalForm.replicaRequired': 'Replica-Anzahl ist erforderlich.',
  'toSignalForm.replicaMin': 'Mindestens 2 Repliken für Multi-Zone HA.',
  'toSignalForm.replicaMax': 'Maximal 5 Repliken erlaubt.',
  'toSignalForm.replicaHelper': 'Die Werte werden über die Regionen hinweg konserviert.',
  'toSignalForm.version': 'Motorversion',
  'toSignalForm.versionSelect': 'Version auswählen',
  'toSignalForm.versionRequired': 'Die Motorversion ist erforderlich.',
  'toSignalForm.versionHelper':
    'Setzt automatisch auf die erste verfügbare Version zurück, wenn sich der Motor ändert.',
  'toSignalForm.clusterName': 'Name des Clusters',
  'toSignalForm.clusterNamePlaceholder': 'z.B. Rechnungs-db-Primär',
  'toSignalForm.clusterNameRequired': 'Der Clustername ist erforderlich.',
  'toSignalForm.clusterNameMinLength': 'Muss mindestens 4 Zeichen sein.',
  'toSignalForm.clusterNameHelper':
    'Debounced 400ms & asynchron mit reservierten Namen geprüft (prod-db, test-cluster, etc.).',
  'toSignalForm.clusterNameChecking': 'Name überprüfen Verfügbarkeit... (debounced 400ms)',
  'toSignalForm.clusterNameReserved': 'Der Clustername „{0}“ ist bereits reserviert. Bitte wählen Sie einen anderen.',
  'toSignalForm.clusterNameAvailable': 'Der Clustername „{0}“ ist verfügbar!',
  'toSignalForm.autoScaling': 'Auto-Skalierung speichern',
  'toSignalForm.autoScalingHelper':
    'Wenn aktiviert, wird die manuelle Speichereingabe automatisch deaktiviert und auf 250 GB zurückgesetzt.',
  'toSignalForm.storageGb': 'Zugeteilte Lagerung (GB)',
  'toSignalForm.storageGbRequired': 'Die Lagergröße ist erforderlich.',
  'toSignalForm.storageGbMin': 'Die Mindestzuweisung beträgt 20 GB.',
  'toSignalForm.storageGbHelper':
    "Gebunden über <code>sf.bindDisabled('storageGb', () =&gt; autoScaling(), &#123; resetOnDisable: true, resetValue: 250 &#125;)</code>.",
  'toSignalForm.storageLocked': '- Automatische Skalierung verwaltet (deaktiviert, auf 250 GB gesperrt)',
  'toSignalForm.storageManual': '✓ Manuelle Zuteilung gestattet',
  'toSignalForm.authMode': 'Authentifizierungsmodus',
  'toSignalForm.authSql': 'Datenbank Native User',
  'toSignalForm.authWindows': 'Unternehmensverzeichnis / Windows-Authentifizierung',
  'toSignalForm.authModeRequired': 'Der Authentifizierungsmodus ist erforderlich.',
  'toSignalForm.authModeHelper':
    'Auswahl der Datenbank Native User mountet Passwort und Bestätigung mit Speicherspeicherung.',
  'toSignalForm.password': 'Master-Passwort',
  'toSignalForm.passwordPlaceholder': 'Min. 8 Zeichen',
  'toSignalForm.passwordRequired': 'Das Master-Passwort ist erforderlich.',
  'toSignalForm.passwordMinLength': 'Muss mindestens 8 Zeichen sein.',
  'toSignalForm.confirmPassword': 'Passwort bestätigen',
  'toSignalForm.confirmPasswordPlaceholder': 'Meister-Passwort wiederholen',
  'toSignalForm.confirmPasswordRequired': 'Eine Passwortbestätigung ist erforderlich.',
  'toSignalForm.passwordMismatch': 'Passwörter stimmen nicht überein.',
  'toSignalForm.confirmPasswordHelper':
    'Automatisch neu validiert, wenn sich Master-Passwort über <code>sf.revalidate</code> ändert.',
  'toSignalForm.tlsCert': 'TLS / SSL Zertifikat',
  'toSignalForm.certManaged': 'Plattform automatisch generiert',
  'toSignalForm.certCustom': 'Benutzerdefiniertes Enterprise-Zertifikat',
  'toSignalForm.certRequired': 'Zertifikatstyp ist erforderlich.',
  'toSignalForm.certHelper':
    'Benutzerdefinierter Modus mountet dynamisch die Zertifikatseingabe und behält eingegebenen Text über Toggles.',
  'toSignalForm.tlsChain': 'PEM Zertifikatskette',
  'toSignalForm.tlsChainPlaceholder': '-----BEGIN CERTIFICATE------ -----END CERTIFICATE----',
  'toSignalForm.tlsChainRequired': 'Die Zertifikatskette ist erforderlich.',
  'toSignalForm.tlsChainMinLength': 'Das Zertifikat muss mindestens 20 Zeichen betragen.',
  'toSignalForm.tlsChainHelper':
    'Geben Sie einen Text ein, wechseln Sie auf "Auto-Generated", und wechseln Sie zurück: Text bleibt erhalten!',
  'toSignalForm.createCluster': 'Cluster erstellen',
  'toSignalForm.resetForm': 'Formular zurücksetzen',
  'toSignalForm.submitting': 'Anfrage zur Clusterbereitstellung an die Steuerebene... (1.0s-Simulation)',
  'toSignalForm.successTitle': '✓ Clusterbereitstellungsanforderung erfolgreich (ID: {0})',
  'toSignalForm.simulatedResponse': 'Simulierte Backend-Antwort in 1,0 Sekunden:',
  'toSignalForm.diagnosticsTitle': 'Echtzeit-Signal-Diagnose',
  'toSignalForm.clusterNameState': 'Name des Clusters (sf.fields.clusterName)',
  'toSignalForm.value': 'Wert:',
  'toSignalForm.debounced': 'Entblößt (400ms):',
  'toSignalForm.valid': 'Gültig:',
  'toSignalForm.touched': 'Berührt:',
  'toSignalForm.errors': 'Fehler:',
  'toSignalForm.sqlCredState': 'SQL Beglaubigungsstaat',
  'toSignalForm.authModeLabel': 'Auth-Modus:',
  'toSignalForm.controlsAttached': 'Angehängte Betätigungseinrichtungen:',
  'toSignalForm.passwordValid': 'Passwort Gültig:',
  'toSignalForm.passwordErrors': 'Passwortfehler:',
  'toSignalForm.confirmValid': 'Gültig bestätigen:',
  'toSignalForm.confirmErrors': 'Fehler bestätigen:',
  'toSignalForm.sanitizedPayload': 'sanitäre Submission Payload (sf.submitValue)',
  'toSignalForm.sanitizedDesc':
    'Auto-Omit UI-nur <code>confirmPassword</code> und verzichtet auf losgelöste <code>password</code> auf Windows-Auth.',
  'toSignalForm.apiGuidesTitle': 'API-Leitfäden für Formulare',
  'toSignalForm.apiGuideBindIfTitle': 'bindIf — Bedingte Feldbäume',
  'toSignalForm.apiGuideBindIfDesc':
    'Mountet oder unmountet eine Gruppe verwandter Kontrollen (z. B. Datenbankanmeldedaten) basierend auf einer reaktiven Bedingung. Getrennte Kontrollen werden automatisch aus der Validierung und Backend-Payload ausgeschlossen, und ihr Eingabewert wird bei Wechseln bei <code>preserveValue: true</code> beibehalten.',
  'toSignalForm.apiGuideBindDisabledTitle': 'bindDisabled — Reaktives Deaktivieren',
  'toSignalForm.apiGuideBindDisabledDesc':
    'Bindet den Aktivierungs- / Deaktivierungsstatus einer Kontrolle direkt an einen booleschen Signal oder reaktiven Getter-Funktion (<code>() =&gt; boolean</code>). Es unterstützt stark typisierte Kontrollen-Schlüssel, direkte <code>sf.controls.&lt;name&gt;</code>-erweiterte Kontrollen und <code>AbstractControl</code>-Instanzen. Standardmäßig wird <code>emitEvent: true</code> verwendet, um die reaktive Status-Signale synchron zu aktualisieren, und es wird eine optionale Reset-on-disable-Funktion mit einem stark typisierten <code>resetValue</code> unterstützt.',
  'toSignalForm.apiGuideBindValidatorsTitle': 'bindValidators / bindControlValidators — Signalgesteuerte Validatoren',
  'toSignalForm.apiGuideBindValidatorsDesc':
    'Ersetzt die Validatoren eines Steuerelements, sobald sich ein Signal oder Getter ändert, und behält dabei den aktuellen Wert. Das interaktive Beispiel oben zeigt Fehler, die aktive Regel und das Zurücksetzen.',
  'toSignalForm.apiGuideSubmitValueTitle': 'sf.submitValue — Bereinigte Übermittlungen',
  'toSignalForm.apiGuideSubmitValueDesc':
    'Löst die Spannung zwischen <code>form.value</code> (die deaktivierte Kontrollen ignoriert) und <code>form.getRawValue()</code> (die UI-Only-Felder wie <code>confirmPassword</code> ausgibt) auf. <code>sf.submitValue()</code> bietet eine kontinuierliche reaktive Signal, die immer gesanitiert und für die Ausgabe oder <code>resourceAsync</code> vorbereitet ist.',
  'toSignalForm.apiGuideFeatureGatingTitle': 'computedAsync + bindIf — Asynchrones Feature-Gating',
  'toSignalForm.apiGuideFeatureGatingDesc':
    'In Cloud- und Enterprise-Anwendungen sind verfügbare Formfelder oft abhängig von regionalen Fähigkeiten oder Feature-Flags, die asynchron von API-Endpunkten gelöst werden. <code>computedAsync</code> leitet eine reaktive <code>Signal&lt;boolean&gt;</code> aus dem ausgewählten Region und Engine, die direkt in <code>sf.bindIf</code> übertragen wird, um die Fähigkeitskontrollen dynamisch zu mounten oder unmounten.',
  'toSignalForm.apiGuideWatchTitle': 'sf.watch — Kaskadierende Aktualisierungen',
  'toSignalForm.apiGuideWatchDesc':
    'Wenn ein Formularfeld-Veränderung in eine andere Kontrolle kaskadieren (z. B. die Verfügbare Versionen bei Änderung des Datenbank-Engines) kann man die traditionelle RxJS-<code>valueChanges.pipe(takeUntilDestroyed())</code>-Muster oder das Signal-erst <code>sf.controls.&lt;name&gt;.watch()</code> / <code>sf.watch()</code>-Utility verwenden. <code>watch</code> läuft innerhalb eines Angular-<code>effect()</code> mit automatischer <code>untracked</code>-Isolation, was <code>NG0600</code>-Signal-Schreibfehler verhindert und die manuelle Abonnierung aufheben vermeidet.',
  'toSignalForm.apiReferenceTitle': 'API-Referenz',
  'toSignalForm.apiToSignalFormTitle': 'toSignalForm(form, options?)',
  'toSignalForm.apiBindIfTitle': 'sf.bindIf(controlName, condition, controlFactory, options?) / bindControlIf',
  'toSignalForm.apiBindDisabledTitle': 'sf.bindDisabled(control, condition, options?) / bindControlDisabled',
  'toSignalForm.apiRevalidateTitle': 'sf.revalidate(target, source) / revalidateOnChange',
  'toSignalForm.apiPropForm': 'Die Angular FormGroup-Instanz zum Wickeln mit reaktiven Signalen und Bindungen.',
  'toSignalForm.apiPropOmit': 'Kontrollieren Sie Namen, um von submitValue Nutzlasten wegzulassen.',
  'toSignalForm.apiPropIncludeDisabled':
    'Ob submitValue deaktivierte Steuerelemente enthält. Bei false wird Angular form.value gelesen, das ein deaktiviertes untergeordnetes Steuerelement weiterhin enthält; daher mit options.omitIf kombinieren.',
  'toSignalForm.apiPropOmitEmptyStrings': 'Ob submitValue leere Zeichenkettenwerte entfernt.',
  'toSignalForm.apiPropOmitNull': 'Ob submitValue null-Werte entfernt.',
  'toSignalForm.apiPropOmitIf':
    'Prädikat pro Steuerelement, das ein Steuerelement aus submitValue entfernt. Erhält den aktuellen Wert, den Namen und das übergeordnete Objekt.',
  'toSignalForm.apiPropDeep': 'Ob submitValue auch verschachtelte Objekte und Arrays bereinigt.',
  'toSignalForm.apiPropValue': 'Reaktives Signal des aktuellen Formwerts.',
  'toSignalForm.apiPropStatus': "Reaktives Signal des Gesamtformstatus ('VALID') 'INVALID' .PENDING' .DISABLED' .",
  'toSignalForm.apiPropValid': 'Berechnetes Signal, das anzeigt, ob das Formular gültig ist.',
  'toSignalForm.apiPropInvalid': 'Berechnetes Signal, das anzeigt, ob das Formular ungültig ist.',
  'toSignalForm.apiPropSubmitValue':
    'Sanitäre Nutzlast, ausgenommen deaktivierte, weggelassene oder nicht montierte Betätigungseinrichtungen.',
  'toSignalForm.apiBindIfControl': 'Name des Steuerelements, das bedingt eingebunden oder entfernt wird.',
  'toSignalForm.apiBindIfCondition': 'Boolesches Signal oder Prädikat, das bestimmt, ob die Steuerung montiert ist.',
  'toSignalForm.apiBindIfPreserveValue': 'Bewahrt den Kontrollwert im Speicher über unmount/remount Zyklen.',
  'toSignalForm.apiBindDisabledControl': 'Zielsteuerung, deren aktivierter/deaktivierter Zustand gebunden ist.',
  'toSignalForm.apiBindDisabledCondition':
    'Boolesches Signal oder Prädikat Rückkehr true zu deaktivieren, false zu aktivieren.',
  'toSignalForm.apiBindDisabledResetOnDisable':
    'Setzt den Kontrollwert automatisch zurück, wenn der deaktivierte Zustand eingegeben wird.',
  'toSignalForm.apiBindDisabledResetValue':
    'Spezifischer Reset-Wert, wenn resetOnDisable aktiv ist; Standardeinstellung, um Initial/Null zu steuern.',
  'toSignalForm.apiBindDisabledEmitEvent': 'Ob enable/deaktive Änderungen Werte/Statusereignisse emittieren.',
  'toSignalForm.apiRevalidateTarget': 'Zielsteuerung zur Neubewertung der Validierung bei Quelländerungen.',
  'toSignalForm.apiRevalidateSources':
    'Steuerelement, Signal oder Getter, dessen Wert-/Statusänderung die erneute Validierung des Ziels auslöst.',
  'toSignalForm.validatorsTitle': 'Reaktive Validatoren (bindValidators)',
  'toSignalForm.validatorsDesc':
    'Schalten Sie eine Richtlinie ein oder aus, um die Validatoren eines Steuerelements über ein Signal zu ersetzen. Der aktuelle Wert bleibt erhalten, während die Gültigkeit sofort neu berechnet wird.',
  'toSignalForm.validatorsStrictLabel': 'Strengen Projektcode verlangen',
  'toSignalForm.validatorsStrictHelper':
    'Im strengen Modus sind mindestens sechs Zeichen aus Kleinbuchstaben, Ziffern oder Bindestrichen erforderlich.',
  'toSignalForm.validatorsCodeLabel': 'Projektcode',
  'toSignalForm.validatorsCodePlaceholder': 'z. B. billing-api',
  'toSignalForm.validatorsRequired': 'Im strengen Modus ist ein Projektcode erforderlich.',
  'toSignalForm.validatorsMinLength': 'Im strengen Modus sind mindestens 6 Zeichen erforderlich.',
  'toSignalForm.validatorsPattern': 'Nur Kleinbuchstaben, Ziffern oder Bindestriche verwenden.',
  'toSignalForm.validatorsRuleStrict':
    'Strenge Regel aktiv: Pflichtfeld, mindestens 6 Zeichen, nur Kleinbuchstaben, Ziffern oder Bindestriche.',
  'toSignalForm.validatorsRuleRelaxed': 'Keine Regel aktiv: jeder Wert wird akzeptiert.',
  'toSignalForm.validatorsValid': 'Der aktuelle Wert erfüllt die aktive Regel.',
  'toSignalForm.validatorsInvalid': 'Der aktuelle Wert erfüllt die aktive Regel nicht.',
  'toSignalForm.validatorsStateTitle': 'Zustand der Validatorenbindung',
  'toSignalForm.validatorsStateDesc': 'Signale folgen dem Steuerelement, während seine Validatoren ersetzt werden',
  'toSignalForm.apiBindValidatorsTitle': 'sf.bindValidators(control, validators, options?) / bindControlValidators',
  'toSignalForm.apiBindValidatorsControl':
    'Name oder Instanz des Zielsteuerelements, dessen Validatoren ersetzt werden.',
  'toSignalForm.apiBindValidatorsValidators':
    'Ein Validator, ein Array, null oder ein Signal bzw. Getter, der die aktive Menge zurückgibt. Bei jeder Änderung der Quelle wird die Menge ersetzt.',
  'toSignalForm.apiBindValidatorsEmitEvent': 'Ob Aktualisierungen der Gültigkeit Wert- und Statusereignisse auslösen.',
  'toSignalForm.apiBindValidatorsUpdateValueAndValidity':
    'Ob die Gültigkeit direkt nach dem Ersetzen der Validatoren neu berechnet wird.',

  'computedAsync.title': 'computedAsync',
  'computedAsync.overview':
    'Die <code>computedAsync</code>-Funktion ist ein vielseitiges Werkzeug, das Werte aus Promises, Observables oder regulären Werten berechnet. Es bietet Flexibilität in der Berechnung durch auswählbare Flattening-Strategien (switch, merge, concat, exhaust) und eine Anfangswertzuweisung. Um <code>computedAsync</code> zu nutzen, muss eine Funktion zurückgegeben werden, die einen Promise, Observable oder regulären Wert zurückgibt. Es gibt dann einen <code>Signal</code>, der den berechneten Wert ausgibt.',
  'computedAsync.example1': 'Beispiel 1: Funktioniert mit Promises',
  'computedAsync.example1Desc': 'Berechnung von Werten aus Promises:',
  'computedAsync.example2': 'Beispiel 2: Funktioniert mit Observables',
  'computedAsync.example2Desc':
    'Wenn ein Observable zurückgegeben wird, wird es automatisch abonniert und wird bei Zerstörung des Komponenten oder Wiederherstellung der Berechnung abbestellt. In folgendem Beispiel, wenn userId sich ändert, wird die vorherige Berechnung abgebrochen (einschließlich aller laufenden API-Aufrufe), und eine neue Berechnung wird gestartet.',
  'computedAsync.example3': 'Beispiel 3: Funktioniert mit regelmäßigen Werten',
  'computedAsync.example3Desc':
    'Dies ermöglicht die Rückgabe regulärer Werte (die nicht aus Promises oder Observables bestehen), aus der Callback-Funktion. Die Callback-Funktion wird in der Microtask-Queue ausgeführt, daher wird sie nicht sofort den Wert ausgeben (Standardmäßig wird undefined zurückgegeben). Um den Wert sofort auszusenden, kann man die requireSync-Option innerhalb des zweiten Argument-Objekts nutzen.',
  'computedAsync.example4': 'Beispiel 4: Funktioniert mit initialValue',
  'computedAsync.example4Desc':
    'Wenn wir einen anfänglichen Wert für den berechneten Wert ermitteln wollen, können wir ihn als das zweite Argument innerhalb des Optionsobjekts bereitstellen.',
  'computedAsync.example5': 'Beispiel 5: Funktioniert mit requireSync',
  'computedAsync.example5Desc':
    'Wenn wir einen Observable haben, der synchron den Wert ausgibt, können wir die requireSync-Option nutzen, um den Wert sofort auszusenden. Diese Funktion ist auch nützlich, um die <code>signal</code>-Typ zu gewährleisten, dass undefined standardmäßig ausgeschlossen wird (<code>Signal<T></code> anstelle von <code>Signal<T | undefined></code>).',
  'computedAsync.example6': 'Beispiel 6: Arbeiten mit createAsyncState Operator',
  'computedAsync.example6Desc':
    'Im folgenden Beispiel haben wir einen <code>Signal</code>, der den Zustand eines API-Aufrufs darstellt. Wir verwenden <code>computedAsync</code> und <code>createAsyncState</code>-Operator, um den Zustand des API-Aufrufs basierend auf dem <code>userId</code> zu berechnen.',
  'computedAsync.example7': 'Beispiel 7: Verhalten (Schalter, Zusammenführung, Konkat, Abgas)',
  'computedAsync.example7Desc':
    'Standardmäßig verwendet <code>computedAsync</code> das Switch-Verhalten. Wenn Sie dieses Verhalten ändern möchten, können Sie die Verhaltensoption innerhalb des Objekts der zweiten Argumenteoptionen bereitstellen.',
  'computedAsync.behaviorSwitch': 'Schalter (Standard)',
  'computedAsync.behaviorSwitchDesc':
    'Wenn die vorherige Berechnung abgebrochen werden soll, wird das Switch-Verhalten verwendet, was der Standard ist. Wenn eine neue Berechnung ausgelöst wird, bevor die vorherige abgeschlossen wird, wird die erste beendet.',
  'computedAsync.behaviorMerge': 'Zusammenführen',
  'computedAsync.behaviorMergeDesc':
    'Um die vorhergehende Berechnung beizubehalten, wird das Merge-Verhalten verwendet. Wenn eine neue Berechnung eingeleitet wird, bevor die vorherige abgeschlossen ist, wird die erste beibehalten, während die letzte gestartet wird.',
  'computedAsync.behaviorConcat': 'Konkate',
  'computedAsync.behaviorConcatDesc':
    'Wenn die Erhaltung der vorherigen Berechnung gewünscht wird, zusammen mit dem Warten auf ihre Fertigstellung, bevor die neue, wird das concat Verhalten gewählt.',
  'computedAsync.behaviorExhaust': 'Abgas',
  'computedAsync.behaviorExhaustDesc':
    'In Fällen, in denen die neue Berechnung unberücksichtigt bleibt, während die vorherige noch andauert, wird das Abgasverhalten ausgewählt.',
  'computedAsync.example8': 'Beispiel 8: Verwendung mit früher berechnetem Wert',
  'computedAsync.example8Desc':
    'Sollte es notwendig sein, den zuvor berechneten Wert in der anschließenden Berechnung zu verwenden, kann er als erstes Argument innerhalb der Callback-Funktion aufgerufen werden.',
  'computedAsync.example9': 'Beispiel 9: Ladedaten Zunächst',
  'computedAsync.example9Desc': 'Benutzer zunächst laden, wenn die Komponente geladen wird:',
  'computedAsync.refresh': 'Aktualisierung',
  'computedAsync.learnTrigger': '<a href="{0}"><code>createTrigger</code> hier lernen</a>.',
  'computedAsync.example10': 'Beispiel 10: Daten laden, wenn Button-Klicks',
  'computedAsync.example10Desc': 'Benutzer nur laden, wenn eine Schaltfläche angeklickt wird:',
  'computedAsync.loadUsers': 'Benutzer laden',
  'computedAsync.example11': 'Beispiel 11: Fehlerbehandlung mit onError',
  'computedAsync.example11Desc':
    'Verwenden Sie den <code>onError</code> Callback, um Fehler anmutig zu handhaben und Fallback-Werte zu liefern. Wenn <code>onError</code> einen Wert zurückgibt, sendet das Signal diesen Wert aus, anstatt einen Fehler zu werfen:',
  'computedAsync.onErrorCallout':
    'Der <code>onError</code>-Callback liefert einen Ersatzwert vom Typ T. Nehmen Sie <code>undefined</code> bei Bedarf ausdrücklich in T auf. Unbehandelte Fehler und Callback-Ausnahmen werden beim Lesen des Signals geworfen und niemals als erfolgreiche Daten zurückgegeben.',
  'computedAsync.example12': 'Beispiel 12: Fehler werden standardmäßig beim Lesen geworfen',
  'computedAsync.example12Desc':
    'Unbehandelte Fehler werden beim Lesen des Signals geworfen. Fangen Sie sie beim Lesen ab oder liefern Sie mit <code>onError</code> einen typisierten Ersatzwert.',
  'computedAsync.throwOnErrorCallout':
    '<code>throwOnError: true</code> führt <code>onError</code> für Nebeneffekte aus und wirft den Fehler trotzdem; der Rückgabewert wird ignoriert. <code>throwOnError: false</code> wird nicht mehr unterstützt.',
  'computedAsync.example13': 'Beispiel 13: Tab-Schalten mit Anfrage-Stornierung (Stream Resilience)',
  'computedAsync.example13Desc':
    'In Multitab UIs können Schaltklappen schnell gleichzeitige Anfragen auslösen, bei denen Anfragen im Flug abgebrochen werden oder fehlschlagen (z.B. Browser-Navigationsstornierungen).',
  'computedAsync.tabResilienceBefore':
    '<strong>Before Fix:</strong> Ein innerer Fehler (z. B. ein abgebrochener HTTP-Aufruf) würde durch <code>switchAll</code> weitergehen und die äußere Observable-Abonnierung dauerhaft beenden. Der UI blieb ständig im Laden-Zustand und konnte nie die nächsten Tabs laden.',
  'computedAsync.tabResilienceAfter':
    '<strong>Nach der Korrektur:</strong> Der innere Fehler wird sicher abgefangen und behandelt, sodass der äußere Stream aktiv bleibt. Beim Wechsel zu einem beliebigen Tab oder bei einem erneuten Versuch werden sofort neue Daten abgerufen und angezeigt.',
  'computedAsync.tabActiveDirectory': 'Active Directory',
  'computedAsync.tabBackupLocations': 'Backup-Standorte',
  'computedAsync.tabCertificates': 'Bescheinigungen',
  'computedAsync.tabSimulateAborted': 'Abgetriebene Anfrage simulieren',
  'computedAsync.tabNotice':
    'Hinweis: Auch nach dieser simulierten abgebrochenen Anfrage, bleibt der Stream lebendig! Klicken Sie auf eine Registerkarte oben, um es nahtlos erholen zu sehen.',
  'computedAsync.example14': 'Beispiel 14: Entkoppelter Injektor',
  'computedAsync.example14Desc':
    'Durch das Übergeben eines optionalen <code>injector</code> im Optionsobjekt kann <code>computedAsync</code> außerhalb eines Umgebungsinjektionskontextes instituiert werden – zum Beispiel innerhalb komposierbarer Hilfsfunktionen, benutzerdefinierter Dienste oder dynamischer Fabrikmethoden:',
  'computedAsync.apiSummary':
    'Berechnet Werte aus Promises, Observables oder regulären Werten und gibt einen Signal zurück, der den berechneten Wert ausgibt.',
  'computedAsync.paramComputation':
    'Eine Funktion, die einen Promise, Observable oder einen regulären Wert zurückgibt. Die Funktion erhält den vorherigen berechneten Wert als optionales erstes Argument.',
  'computedAsync.paramOptions': 'Konfigurationsoptionen für die async Berechnung.',
  'computedAsync.propInitialValue':
    'Der Anfangswert für das berechnete Signal, bevor die Berechnung abgeschlossen wird.',
  'computedAsync.propRequireSync': 'Falls wahr, muss die Berechnung synchron emittiert werden.',
  'computedAsync.propBehavior':
    'Strategie zur Verarbeitung mehrerer Berechnungen: "switch", "merge", "concat" oder "exhaust". Standard: "switch".',
  'computedAsync.propOnError': 'Fehler-Handler-Callback, der Fehler von async-Operationen empfängt.',
  'computedAsync.propThrowOnError': 'Wenn wahr, werden Fehler geworfen und verbreitet.',
  'computedAsync.returnsDesc': 'Ein Signal, das den berechneten Wert ausgibt.',
  'combineFrom.title': 'combineFrom',
  'combineFrom.overview':
    'Die <code>combineFrom</code>-Funktion nimmt ein Array oder Objekt aus Observables oder Signals und erzeugt einen Signal, der den aggregierten Wert aus diesen Quellen ausgibt. Ähnlich wie <code>combineLatest</code>, aber nahtlos unterstützt Signals. Unterstützt benutzerdefinierte Injector und Anfangswerte.',
  'combineFrom.example1': 'Beispiel 1: Grundlegende Verwendung',
  'combineFrom.example1Desc': 'Kombinieren Sie mehrere Signale oder Observables:',
  'combineFrom.example2': 'Beispiel 2: Mit RxJS Pipe Operator',
  'combineFrom.example2Desc': 'Übergeben Sie einen RxJS Rohroperator, um die emittierten Werte zu manipulieren:',
  'combineFrom.example3': 'Beispiel 3: Asynchroner Code handhaben',
  'combineFrom.example3Desc':
    'Verwenden Sie die Option <code>startWith</code> oder <code>initialValue</code>, um Async-Beobachtbare zu handhaben:',
  'combineFrom.example4': 'Beispiel 4: Echtes Beispiel - Gefilterte Daten',
  'combineFrom.example4Desc':
    'Kombinieren Sie Suchkriterien mit einer API-Ressource, um clientseitige Filterung und Sortierung durchzuführen:',
  'combineFrom.example5': 'Beispiel 5: Deduplizierte Initialisierung & expliziter Injektor',
  'combineFrom.example5Desc':
    'Dedupliziert die Ausgangssignalemission. Separate Quellen können immer noch Zwischenkombinationen erzeugen; verwenden Sie computed() zur synchronen Signalableitung.',
  'combineFrom.apiSummary':
    'Kombiniert Observable und Signal Quellen mit combineLatest Semantik und dedupliziert pro Quelle.',
  'combineFrom.paramSources':
    'Ein Objekt oder Array von Observables oder Signals zu kombinieren. Wenn ein Objekt bereitgestellt wird, wird das Ergebnis ein Objekt mit den gleichen Schlüsseln sein.',
  'combineFrom.paramOperator':
    'Ein RxJS Rohrbediener, um die emittierten Werte zu manipulieren, bevor sie emittiert werden.',
  'combineFrom.paramOptions': 'Konfigurationsoptionen einschließlich initialValue und Injektor.',
  'combineFrom.returnsDesc':
    'Ein Signal, das ein Array oder Objekt aussendet (abhängig vom Eingangstyp), das die neuesten Werte aus allen Quellen observables und Signale enthält.',
  'resourceAsync.title': 'resourceAsync',
  'resourceAsync.overview':
    'Die Funktion <code>resourceAsync</code> erstellt eine reaktive Ressource mit vollständiger Zustandsverfolgung für asynchrone Vorgänge. Sie unterstützt Observables, Promises und synchrone Werte, bricht veraltete Anfragen automatisch ab und bietet manuelles Neuladen sowie getrennte Statusinformationen.',
  'resourceAsync.basicSection': 'Grundlegende Beispiele',
  'resourceAsync.intermediateSection': 'Zwischenbeispiele',
  'resourceAsync.whenToUseSection': 'Wann verwendet werden soll',
  'resourceAsync.advancedSection': 'WritableResourceRef - Kommunalverwaltung',
  'resourceAsync.nestedSection': 'Erweitertes Muster: Verschachtelte Ressourcen',
  'resourceAsync.example1': 'Beispiel 1: Grundlegende reaktive Abfrage mit Auto-Dependenz-Tracking',
  'resourceAsync.example1Desc':
    'Erzeugt eine Ressource, die automatisch Daten abholt und bei Änderung von Abhängigkeiten wieder zurücktritt. Jedes Signal, das innerhalb der Quellfunktion gelesen wird, wird zu einer reaktiven Abhängigkeit.',
  'resourceAsync.example2': 'Beispiel 2: Faules Laden',
  'resourceAsync.example2Desc':
    'Verwenden Sie <code>lazy: true</code>, um das Laden bis zum Aufruf von <code>reload()</code> oder <code>execute()</code> aufzuschieben. Die Ressource startet im Zustand idle und ruft Daten erst nach ausdrücklichem Auslösen ab:',
  'resourceAsync.loadUsers': 'Benutzer laden',
  'resourceAsync.notLoadedIdle': 'Noch nicht geladen (idle)',
  'resourceAsync.example3': 'Beispiel 3: Ursprünglicher Wert',
  'resourceAsync.example3Desc':
    'Geben Sie einen anfänglichen Wert an, der angezeigt werden soll, bevor der erste Abruf abgeschlossen ist:',
  'resourceAsync.example3Callout':
    'Nützlich beim Navigieren von einer Liste zur Detailseite, wo Sie bereits einige Daten haben, um sofort anzuzeigen.',
  'resourceAsync.example4': 'Beispiel 4: Fehlerbehandlung mit Fallback und Fehlerverbreitung',
  'resourceAsync.example4Desc':
    'Behandle Fehler mit <code>onError</code> Callback, um Fallback-Werte bereitzustellen, oder benutze <code>throwOnError: true</code>, um Fehler zu propagieren:',
  'resourceAsync.triggerFallback': 'Aufforderung zum Auslösen (wird zurückfallen)',
  'resourceAsync.showingFallback': 'Zeigt Fallback-Benutzer nach Fehler',
  'resourceAsync.errorPropagation': 'Fehlerverbreitung',
  'resourceAsync.example5': 'Beispiel 5: Mutationen mit execute() - Benutzer-Registrierungsformular',
  'resourceAsync.example5Desc':
    'Für Mutationen (POST/PUT/DELETE) verwenden Sie <code>execute()</code> statt <code>reload()</code>. <code>execute()</code> gibt eine abwartbare <code>Promise&lt;T&gt;</code> zurück, die genau den in <code>resource.value()</code> geschriebenen Wert liefert. Bei erneuter Ausführung werden veraltete Werte und Fehler gelöscht. Auch Aufrufe ohne Abwarten sind ohne unbehandelte Promise-Ablehnungen sicher.',
  'resourceAsync.regUsername': 'Benutzername',
  'resourceAsync.regEmail': 'E-Mail',
  'resourceAsync.regPassword': 'Passwort',
  'resourceAsync.regSubmit': 'Register',
  'resourceAsync.example6': 'Beispiel 6: Verhalten (Schalter, Auspuff)',
  'resourceAsync.example6Desc': 'Kontrollieren Sie, wie mehrere gleichzeitige Anfragen behandelt werden:',
  'resourceAsync.example7': 'Beispiel 7: Statusverfolgung',
  'resourceAsync.example7Desc':
    'Zugriff auf granulare Statusinformationen mit dem <code>status()</code> Signal. Verwenden Sie <code>computed()</code> für abgeleiteten Zustand:',
  'resourceAsync.example8': 'Beispiel 8: Deklarative Definition & AbortSignal Propagation',
  'resourceAsync.example8Desc':
    '<code>resourceAsync</code> unterstützt eine deklarative Definition über <code>ResourceAsyncDefinition&lt;P, T&gt;</code> mit <code>params</code> und <code>loader</code>, propagiert <code>context.abortSignal</code> für Cancellation-Generierung-Verfolgung und verspätete Promise-Abwicklung.',
  'resourceAsync.declarativeTitle': 'Live-Showcase: Deklarative Definition & Stornierung',
  'resourceAsync.quickSwitchDemo': 'Schnellschalter (Trigger-Abbruch)',
  'resourceAsync.activeSearchLogs': 'Echtzeit-AbortSignal & Anforderung Lebenszyklus-Protokoll',
  'resourceAsync.optimisticTitle': 'Beispiel 1: Optimistische Updates - Todo Toggle',
  'resourceAsync.optimisticDesc':
    'Aktualisieren Sie das UI unmittelbar vor der Serverbestätigung. Wenn die Serveranfrage fehlschlägt, können Sie die Änderung rückgängig machen.',
  'resourceAsync.cacheFirstTitle': 'Beispiel 2: Cache-First Laden',
  'resourceAsync.cacheFirstDesc':
    'Zeigt die zwischengespeicherten Daten sofort beim Abrufen frischer Daten im Hintergrund an. Dies eliminiert das Laden von Spinnern für Benutzer mit zwischengespeicherten Inhalten.',
  'resourceAsync.formDraftTitle': 'Beispiel 3: Formularentwurf - Zähler mit Speichern/Discard',
  'resourceAsync.formDraftDesc':
    'Erlauben Sie Benutzern, Daten lokal zu bearbeiten, bevor sie auf dem Server gespeichert werden. Sie können Änderungen speichern oder sie durch Nachladen vom Server abwerfen.',
  'resourceAsync.nestedTitle': 'Implementierung & Demo',
  'resourceAsync.nestedProjects': 'Projekte',
  'resourceAsync.nestedLoadingItems': 'Einträge werden geladen...',
  'resourceAsync.nestedRefreshing': 'Erfrischend...',
  'resourceAsync.nestedThName': 'Bezeichnung',
  'resourceAsync.nestedThStatus': 'Status',
  'resourceAsync.nestedThOrg': 'Organisation',
  'resourceAsync.nestedThActions': 'Maßnahmen',
  'resourceAsync.nestedLoadOrg': 'Org laden',
  'resourceAsync.nestedRetry': 'Wiederholen',
  'resourceAsync.nestedRefreshItems': 'Einträge aktualisieren',
  'resourceAsync.nestedLoadAllOrgs': 'Alle Orgeln laden',
  'queryResource.title': 'queryResource',
  'queryResource.overview':
    '<code>queryResource</code> verwaltet den Serverzustand deklarativ in Angular Signals, mit Cache und Deduplizierung. Zusammen mit <code>mutateResource</code> und <code>QueryClient</code> unterstützt es Hintergrund-Polling, stale-while-revalidate, das Zusammenfassen gleichzeitiger Anfragen und tagbasierte Invalidierung.',
  'queryResource.comparisonTitle': 'Wann zu verwenden: queryResource gegen resourceAsync',
  'queryResource.comparisonIntro':
    'Beide Primitive verwenden Angular Signals für reaktive UI Bindungen, aber sie adressieren verschiedene Ebenen Ihrer Anwendungsarchitektur:',
  'queryResource.cardResourceAsyncTitle': 'resourceAsync (lokaler asynchroner Zustand der Komponente)',
  'queryResource.cardQueryResourceTitle': 'queryResource (Geteilter Server- und Entity-Cache)',
  'queryResource.scope': 'Anwendungsbereich',
  'queryResource.cache': 'Zwischenspeicher',
  'queryResource.mutations': 'Mutationen',
  'queryResource.freshness': 'Frische',
  'queryResource.polling': 'Umfragen',
  'queryResource.invalidation': 'Invalidität',
  'queryResource.bestFor': 'Am besten für',
  'queryResource.resourceAsyncScopeDesc': 'Gebunden streng an den Lebenszyklus der einzelnen Komponenteninstanz.',
  'queryResource.resourceAsyncCacheDesc': 'Kein globaler Cache. Zerstören der Komponente zerstört die Daten.',
  'queryResource.resourceAsyncMutationsDesc': 'Built-in execute() für direkte einmalige Trigger.',
  'queryResource.resourceAsyncBestForDesc':
    'Formular-Einreichzustände, lokale Typeahead-Suchfilter, modal-isolierte Datenabrufe, Dateiexporte.',
  'queryResource.queryResourceScopeDesc': 'Weltweit über Routen und Komponenten hinweg von QueryClient verwaltet.',
  'queryResource.queryResourceCacheDesc':
    'Identische Abfragetasten teilen sich im Flug HTTP Anfragen und Speicher-Cache.',
  'queryResource.queryResourceFreshnessDesc': 'Konfigurierbare staleTime und gcTime (Stale-While-Revalidate).',
  'queryResource.queryResourcePollingDesc': 'Koordiniert pollInterval, die Tab Sichtbarkeit automatisch respektiert.',
  'queryResource.queryResourceInvalidationDesc': 'Über Tag-Ungültigkeit von mutateResource automatisch behoben.',
  'queryResource.queryResourceBestForDesc':
    'Server-Entitäten (Benutzer, Dashboards, Projekte, Cluster-Zustand) über mehrere Ansichten verteilt.',
  'queryResource.thFeature': 'Funktion',
  'queryResource.rowPrimaryLayer': 'Primäre Ebene',
  'queryResource.rowPrimaryLayerResource': 'Status der lokalen async-Komponente',
  'queryResource.rowPrimaryLayerQuery': 'Client-weiter geteilter Server-Zustand',
  'queryResource.rowSharedMemory': 'Gemeinsamer Speicher-Cache',
  'queryResource.badgeNoneComponent': 'Keine (Komponentengebundene)',
  'queryResource.badgeGlobalKey': 'Global von QueryKey',
  'queryResource.rowDeduplication': 'Parallele Anforderungsdeduplikation',
  'queryResource.badgePerInstance': 'Pro Instanz (switch/exhaust)',
  'queryResource.badgeClientCoalesced': 'Mandantenweit verkohlt',
  'queryResource.rowStaleWhileRevalidate': 'Stale-While-Revalidate',
  'queryResource.badgeManualPreserve': 'Manuell (preserveValueOnError)',
  'queryResource.badgeAutoStale': 'Automatisch über staleTime',
  'queryResource.rowBackgroundPolling': 'Hintergrundbefragung',
  'queryResource.badgeNoneBuiltIn': 'Keine eingebaute (oder externe Umfrage)',
  'queryResource.badgeCoordinatedVisibility': 'Koordiniert + Sichtbar',
  'queryResource.rowTagInvalidation': 'Tag-basierte Invalidierung',
  'queryResource.badgeManualReload': 'manueller Neustart-Auslöser',
  'queryResource.badgeAutoMutate': 'Automatisch über mutateResource',
  'queryResource.lifecycleTitle': 'Lebenszyklus-Zustände & Signal-Matrix',
  'queryResource.lifecycleIntro':
    'Verstehen Sie die Funktionsunterschiede zwischen isLoading, isInitialLoading und isRefreshing, um flackernde weiße Bildschirme zu vermeiden und reibungslose Hintergrundaktualisierungen umzusetzen. Die Matrix setzt einen definierten erfolgreichen Wert voraus. hasValue() liefert bei undefined den Wert false.',
  'queryResource.matrixState': 'Lebenszyklus-Zustand',
  'queryResource.matrixStatus': 'status()',
  'queryResource.matrixWhenToUse': 'Empfohlenes UI-Verhalten',
  'queryResource.matrixInitialLoad': 'Erster Abruf ohne Cache',
  'queryResource.matrixInitialLoadUsage': 'Seiten-Skelett oder zentralen Spinner anzeigen; noch keine Daten verfügbar.',
  'queryResource.matrixResolved': 'Abgeschlossen / Gecacht',
  'queryResource.matrixResolvedUsage': 'Inhalt normal rendern; Daten sind verfügbar und aktuell oder veraltet.',
  'queryResource.matrixRefreshingState': 'Hintergrundaktualisierung (SWR)',
  'queryResource.matrixRefreshingUsage':
    'Bestehende UI sichtbar lassen! Dezenten Inline-Indikator oder Ladezustand am Aktualisieren-Button anzeigen.',
  'queryResource.matrixInitialError': 'Initialer Fehler',
  'queryResource.matrixInitialErrorUsage':
    'Vollständigen Fehlerzustand / Leere Karte mit Wiederholen-Button anzeigen (isInitialError() ist true).',
  'queryResource.matrixRefreshError': 'Aktualisierungsfehler',
  'queryResource.matrixRefreshErrorUsage':
    'Zwischengespeicherte Daten weiterhin anzeigen! Nicht-blockierendes Warnbanner oder Toast anzeigen (isRefreshError() ist true).',
  'queryResource.placementTitle': 'Architektur: Komponenten- vs. Service-Platzierung',
  'queryResource.loading': 'Wird geladen…',
  'queryResource.placementIntro':
    'Wo sollten Abfragen platziert werden? Da <code>queryResource</code> auf Angular Dependency Injection basiert, funktioniert es sowohl in Komponenten als auch in Services. Wählen Sie die passende Platzierung basierend auf Gültigkeitsbereich und Freigabebedarf:',
  'queryResource.thPlacement': 'Platzierung',
  'queryResource.thScopeLifetime': 'Geltungsbereich & Lebensdauer',
  'queryResource.thStateSharing': 'Zustandsfreigabe',
  'queryResource.thCoordination': 'Abstimmung der Neuabfrage',
  'queryResource.thRecommendation': 'Optimal für',
  'queryResource.rowComponentPlacement': 'Komponenten-Platzierung',
  'queryResource.rowComponentScope': 'An Komponenten-Injektor gebunden; wird beim Entladen zerstört',
  'queryResource.rowComponentSharing': 'Isoliert in einer einzelnen Komponenteninstanz',
  'queryResource.rowComponentCoord': 'Lokale Auslöser (query.reload())',
  'queryResource.rowComponentRec': 'Isolierte Ansichten, Modale, Formulare, Detail-Tabs',
  'queryResource.rowServicePlacement': 'Service-Platzierung',
  'queryResource.rowServiceScope': 'An Service-Injektor gebunden; bleibt über Routenwechsel hinweg aktiv',
  'queryResource.rowServiceSharing': 'Synchron über mehrere Komponenten und Routen hinweg geteilt',
  'queryResource.rowServiceCoord': 'Globale Koordination über Service-Aktionen und Tag-Invalidierung',
  'queryResource.rowServiceRec': 'Authentifizierungssitzung, aktive Mandanten-/Datenbankauswahl, Master-Detail',
  'queryResource.tabServicePatternA': 'Muster A: Globale Authentifizierungssitzung (Root-Service)',
  'queryResource.tabServicePatternADesc':
    'Ein Singleton-Service verwaltet currentUser und updateProfile. Mehrere Komponenten lesen denselben Signal-Zustand ohne RxJS-Subjects oder Event-Busse.',
  'queryResource.tabServicePatternB': 'Muster B: Parametrisiertes Master-Detail (Feature-Service)',
  'queryResource.tabServicePatternBDesc':
    'Ein Feature-Service hält activeDatabaseId. Wenn die Auswahlliste das Signal aktualisiert, lädt queryResource automatisch die passenden Detailspezifikationen.',
  'queryResource.tabComponentPlacement': 'Muster C: Komponenten-Platzierung (Isolierte Ansicht)',
  'queryResource.tabComponentPlacementDesc':
    'Die direkte Komponentenplatzierung ist der sauberste Ansatz, wenn Daten nur für eine einzige Ansicht bestimmt sind.',
  'queryResource.simulatedTopbar': 'Globale Topbar-Navigation',
  'queryResource.simulatedProfile': 'Benutzerprofil-Karte',
  'queryResource.simulatedMasterList': 'Master-Liste (Datenbank auswählen)',
  'queryResource.simulatedDetailCard': 'Detailansicht (Aktive Spezifikationen)',
  'queryResource.updateNameBtn': 'Name aktualisieren',
  'queryResource.componentPlacementAdvice':
    'Die Komponentenplatzierung wird empfohlen, wenn Daten strikt auf eine Ansicht beschränkt sind. Sie erfordert keine zusätzlichen Servicedateien und wird beim Zerstören der Komponente automatisch freigegeben.',
  'queryResource.demo1Section': 'Anforderungsbündelung & Deduplizierung',
  'queryResource.demo1SectionDesc':
    'Wenn zwei oder mehr Komponenten gleichzeitig montieren und den gleichen Abfrageschlüssel anfordern, teilt <code>QueryClient</code> die einzelne In-Flight-Netzwerkanforderung. Beide Komponenten erhalten die exakt gleiche Antwort mit null redundantem Datenverkehr.',
  'queryResource.demo1PlaygroundTitle': 'Unabhängige Komponenten teilen In-Flight-Netzwerkanfragen',
  'queryResource.demo1PlaygroundDesc':
    'Simuliert zwei unabhängige Komponenten (TopbarStatusComponent und DashboardMetricsComponent), die gleichzeitig geladen werden und dieselben Cluster-Metriken anfordern. Klicken Sie auf „Abfrage neu laden“, um zu überprüfen, dass nur 1 tatsächlicher HTTP-Aufruf erfolgt.',
  'queryResource.badgeDeduplication': 'Deduplikation',
  'queryResource.actualHttpCalls': 'Tatsächliche HTTP-Aufrufe: {0}',
  'queryResource.reloadQuery': 'Abfrage neu laden',
  'queryResource.widgetATitle': 'Globale Navigationsleiste',
  'queryResource.widgetASubtitle': 'TopbarStatusComponent (Aktive Benutzer & Status)',
  'queryResource.widgetBTitle': 'Haupt-Dashboard-Karte',
  'queryResource.widgetBSubtitle': 'DashboardMetricsComponent (CPU-Last & Speicher)',
  'queryResource.activeUsers': 'Aktive Benutzer',
  'queryResource.cpuLoad': 'CPU Last',
  'queryResource.memoryUsage': 'Speichernutzung',
  'queryResource.status': 'Status',
  'queryResource.updated': 'Aktualisiert',
  'queryResource.demo2Section': 'Stale-While-Revalidate & Frische-Richtlinien',
  'queryResource.demo2SectionDesc':
    "<code>staleTime</code> steuert, wie lange gespeicherte Daten frisch bleiben. Wenn ein Beobachter Daten während des frischen Anfrages anfordert, werden sie sofort aus der Speicherung geladen. Wenn veraltet, werden die gespeicherten Daten sofort angezeigt, während ein Hintergrund-Refresh im Hintergrund ausführt, ohne die UI (indiziert durch <code>status: 'reloading'</code>) zu löschen.",
  'queryResource.focusRefetchNoteTitle': 'Aktualisierung bei Tab-Fokus',
  'queryResource.focusRefetchNoteBody':
    'Standardmäßig ist refetchOnFocus in ngx-lift deaktiviert, um Unternehmens-Backends vor Lastspitzen zu schützen. Übergeben Sie { refetchOnFocus: true } in den Abfrageoptionen, um beim Zurückkehren zum Tab automatisch zu aktualisieren.',
  'queryResource.configuredStaleTime': 'Konfiguriert staleTime: {0} Sekunden',
  'queryResource.freshnessBadgeFresh': 'FRESH',
  'queryResource.freshnessBadgeStale': 'STALE',
  'queryResource.networkCalls': 'Netzwerkaufrufe: {0}',
  'queryResource.triggerReadReload': 'Auslösen Lesen/Neuladen',
  'queryResource.revalidatingAlert': 'Hintergrund revalidiert in Arbeit... vorhandene UI bleibt interaktiv!',
  'queryResource.clusterNodes': 'Clusterknoten',
  'queryResource.healthyNodes': '{0} / {1} Gesund',
  'queryResource.region': 'Region',
  'queryResource.snapshotTime': 'Snapshot Zeit',
  'queryResource.demo3Section': 'Koordiniertes Polling mit Sichtbarkeitserkennung',
  'queryResource.demo3SectionDesc':
    'Konfigurieren Sie <code>pollInterval</code>, um aktive Abfragen regelmäßig zu aktualisieren. Mehrere Beobachter, die unterschiedliche Intervalle anfordern, werden auf das schnellste Intervall koordiniert. Polling pausiert automatisch, wenn der Browser-Fenster versteckt ist, und wird sofort wieder aufgenommen, wenn es zurückkehrt.',
  'queryResource.demo3PlaygroundTitle': 'Hintergrundbefragung',
  'queryResource.demo3PlaygroundDesc':
    'Aktivieren Sie das Polling und beobachten Sie den Puls des Herzschlags. Beachten Sie, dass es anhält, wenn Sie Tabs wechseln!',
  'queryResource.badgePolling': 'Umfragen',
  'queryResource.startPolling': 'Umfrage starten (3s)',
  'queryResource.stopPolling': 'Umfrage beenden',
  'queryResource.totalPollCycles': 'Umfragezyklen insgesamt: {0}',
  'queryResource.ping': 'Ping',
  'queryResource.lastPulse': 'Letzter Puls',
  'queryResource.pollingIdleMsg':
    'Das Polling ist derzeit im Leerlauf. Klicken Sie auf "Polling starten", um Live-koordinierte Hintergrundüberprüfungen zu beobachten.',
  'queryResource.demo4Section': 'Mutationen & Tag-Invalidierung (mutateResource)',
  'queryResource.demo4SectionDesc':
    '<code>mutateResource</code> verarbeitet asynchrone Schreibvorgänge. Nach erfolgreicher Mutation werden passende Tags ungültig, wodurch alle aktiven Abfragen mit diesen Tags automatisch die neuesten Serverdaten im Hintergrund widerlegen.',
  'queryResource.demo4PlaygroundTitle': 'Tag-basierte Invalidierung',
  'queryResource.demo4PlaygroundDesc':
    'Fügen Sie ein neues Mitglied hinzu. usersQuery kehrt nach der Mutationsvervollständigung automatisch im Hintergrund zurück!',
  'queryResource.badgeMutations': 'Mutationen',
  'queryResource.addTeamMember': 'Teammitglied hinzufügen',
  'queryResource.nameLabel': 'Bezeichnung',
  'queryResource.namePlaceholder': 'z.B. Charlie Brown',
  'queryResource.roleLabel': 'Rolle',
  'queryResource.rolePlatformEngineer': 'Plattform-Ingenieur',
  'queryResource.roleSre': 'Ingenieur für Zuverlässigkeit auf der Baustelle',
  'queryResource.roleProductDesigner': 'Produktdesigner',
  'queryResource.addMemberBtn': 'Mitglied hinzufügen',
  'queryResource.savingBtn': 'Speichern...',
  'queryResource.activeMembersTitle': 'Aktive Teammitglieder',
  'queryResource.thId': 'ID',
  'queryResource.thName': 'Bezeichnung',
  'queryResource.thRole': 'Rolle',
  'queryResource.diagnosticsSection': 'Entwickler-Diagnose & Cache-Inspektor',
  'queryResource.diagnosticsSectionDesc':
    'Registrieren Sie provideQueryDevtools() einmal in app.config.ts für einen schwebenden Entwicklungsstarter. Prüfen Sie Abfragen im unteren Bereich, während die Anwendung bedienbar bleibt.',
  'queryResource.diagnosticsPlaygroundTitle': 'Abfrage-Inspektor',
  'queryResource.diagnosticsPlaygroundDesc':
    'Suchen, filtern und sortieren Sie Abfragen und prüfen Sie Daten, Fehler und Zeitangaben. Neu laden ruft den gewählten Loader auf. Diese Dokumentationsvorschau ist auch in Produktion aktiviert.',
  'queryResource.badgeDiagnostics': 'Diagnose',
  'queryResource.refreshDiagnostics': 'Diagnostik aktualisieren',
  'queryResource.diagTotalEntries': 'Einträge insgesamt',
  'queryResource.diagActiveQueries': 'Aktive Abfragen',
  'queryResource.diagInactiveQueries': 'Inaktiv (GC ausstehenden)',
  'queryResource.diagPendingRequests': 'Ausstehende Abfragen',
  'queryResource.diagTotalObservers': 'Beobachter insgesamt',
  'queryResource.diagVisibility': 'Sichtbarkeit',
  'queryResource.diagVisible': 'Aktiv',
  'queryResource.diagHidden': 'Versteckt / inaktiv',
  'queryResource.thQueryKey': 'Abfrageschlüssel',
  'queryResource.thObservers': 'Beobachter',
  'queryResource.thRemainingGc': 'GC Countdown',
  'queryResource.thRemainingPoll': 'Nächste Umfrage in',
  'queryResource.noQueriesCached': 'Keine Abfrageeinträge im Cache.',
  'queryResource.apiReference': 'API-Referenz',
  'mutateResource.title': 'mutateResource',
  'mutateResource.overview':
    '<code>mutateResource</code> koordiniert asynchrone Server-Schreibvorgänge (POST, PUT, PATCH, DELETE) mit automatischer tagbasierte Cache-Invalidierung, eingebauten Konkurrenzstrategien (exhaust, concat, parallel) und reaktive Angular Signals.',
  'mutateResource.featuresTitle': 'Wichtige Fähigkeiten',
  'mutateResource.featuresIntro':
    'Im Gegensatz zu schreibgeschützten Abfragen, die reaktiv durch Parameteränderungen auslösen, laufen Mutationen streng nach expliziter Benutzerinteraktion.',
  'mutateResource.cardTagInvalidationTitle': 'Automatische Tag-Invalidierung',
  'mutateResource.cardTagInvalidationDesc':
    'Ungültige Tags beim Schreiberfolg, um alle aktiven queryResource-Beobachter automatisch ohne manuelles Nachladen von Klempnern in der Anwendung aufzufrischen.',
  'mutateResource.cardConcurrencyTitle': 'Konfigurierbare Übereinstimmung',
  'mutateResource.cardConcurrencyDesc':
    'Gleichzeitige Übermittlungen steuern: "exhaust" ignoriert doppelte Klicks oder verbindet sie mit der laufenden Ausführung; "concat" verwendet eine FIFO-Warteschlange; "parallel" ist der Standard.',
  'mutateResource.cardSignalsTitle': 'Reaktiver Zustand Signals',
  'mutateResource.cardSignalsDesc':
    'Bietet reaktive Werte, Fehler, Status ("idle" | "loading" | "resolved" | "error") und isLoading-Signale, die für OnPush-Änderungserkennung optimiert sind.',
  'mutateResource.cardPromiseTitle': 'Direkte Promise-Rückgabe',
  'mutateResource.cardPromiseDesc':
    'Der mutate()-Aufruf gibt einen Standard Promise zurück, so dass async/await und die Syntax in Komponenten-Ereignishandlern versucht/eingefangen wird.',
  'mutateResource.demo1Section': '1. Tag Invalidation mit aktiven Abfragen',
  'mutateResource.demo1SectionDesc':
    'Das Senden einer Mutation entwertet passende Tags und löst sofort Hintergrundaktualisierungen für aktive queryResource-Instanzen aus, die diese Tags beobachten.',
  'mutateResource.demo1PlaygroundTitle': 'Artikel- & Beobachtungsabfrage-Update erstellen',
  'mutateResource.demo1PlaygroundDesc':
    'Senden Sie das Formular, um einen Benutzer hinzuzufügen. Beachten Sie, wie die Benutzertabelle automatisch durch Tag-Ungültigkeit aktualisiert, ohne manuelle Reload-Aufrufe!',
  'mutateResource.badgeInvalidation': 'Tag-Invalidierung',
  'mutateResource.addTeamMember': 'Teammitglied hinzufügen',
  'mutateResource.nameLabel': 'Bezeichnung',
  'mutateResource.namePlaceholder': 'z.B. Dana Scully',
  'mutateResource.roleLabel': 'Rolle',
  'mutateResource.rolePlatformEngineer': 'Plattform-Ingenieur',
  'mutateResource.roleSre': 'Ingenieur für Zuverlässigkeit auf der Baustelle',
  'mutateResource.roleProductDesigner': 'Produktdesigner',
  'mutateResource.addMemberBtn': 'Mitglied hinzufügen',
  'mutateResource.savingBtn': 'Speichern...',
  'mutateResource.activeMembersTitle': 'Aktive Teammitglieder',
  'mutateResource.thId': 'ID',
  'mutateResource.thName': 'Bezeichnung',
  'mutateResource.thRole': 'Rolle',
  'mutateResource.demo2Section': '3. Concurrency Modes: Auspuff, Konkat und parallel',
  'mutateResource.demo2SectionDesc':
    'Testen Sie, wie unterschiedliche Konkurrenzstrategien schnelle Buttonklicks behandeln. "exhaust" verhindert versehentliche Doppelabmeldung, indem es doppelte Klicks während einer Mutation ignoriert oder joinet.',
  'mutateResource.demo2PlaygroundTitle': 'Simulation für schnelle Klicks und Konkurrenz',
  'mutateResource.demo2PlaygroundDesc':
    'Wählen Sie einen Modus und klicken Sie dann mehrmals schnell auf "Trigger 800ms Mutation", um zu sehen, wie ausgeführt wird.',
  'mutateResource.badgeConcurrency': 'Übereinstimmung',
  'mutateResource.modeLabel': 'Strategie für die gemeinsame Währung',
  'mutateResource.modeExhaust': 'Auspuff (Drop schnelle Doppelklicks - doppelte Ablageschutz)',
  'mutateResource.modeConcat': 'concat (Queue-Anrufe in Folge)',
  'mutateResource.modeParallel': 'parallel (jede Anrufung unabhängig ausführen)',
  'mutateResource.triggerMutationBtn': 'Auslöser 800ms Mutation',
  'mutateResource.totalClicks': 'Schaltflächenklicks insgesamt: {0}',
  'mutateResource.actualExecutions': 'Tatsächliche Ausführung: {0}',
  'mutateResource.inFlight': 'Derzeit In-Flight: {0}',
  'mutateResource.recentLogs': 'Ausführungsprotokoll',
  'mutateResource.clearLogs': 'Protokoll löschen',
  'mutateResource.noLogsYet': 'Noch keine Mutationen durchgeführt. Klicken Sie auf den Button oben, um zu beginnen.',
  'mutateResource.demo3Section': '2. Reaktiver Status Signals & Fehlerwiederherstellung',
  'mutateResource.demo3SectionDesc':
    '<code>mutateResource</code> trennt Fehler vom Wert. Bei einer fehlgeschlagenen Schreiboperation enthält das Fehlersignal den Fehler, status wird "error" und die zurückgegebene Promise wird für die Behandlung mit try/catch abgelehnt.',
  'mutateResource.demo3PlaygroundTitle': 'Statussignale und Wiederherstellung nach Fehlern',
  'mutateResource.demo3PlaygroundDesc':
    'Schalten Sie die Fehlersimulation ein und lösen Sie die Aktion aus, um den reaktiven Fehlerzustand zu überprüfen.',
  'mutateResource.badgeError': 'Fehlerbehebung',
  'mutateResource.simulateErrorLabel': '500 Server-Fehler simulieren',
  'mutateResource.saveSettingsBtn': 'Konfiguration speichern',
  'mutateResource.statusLabel': 'Status',
  'mutateResource.isLoadingLabel': 'isLoading',
  'mutateResource.errorSuccessMsg': 'Konfiguration erfolgreich gespeichert!',
  'mutateResource.apiReference': 'API-Referenz',
  'injectParams.example1Title': 'Beispiel 1: Alle Routenparameter ermitteln',
  'injectParams.example1Desc':
    'Wenn ohne Argumente aufgerufen wird, gibt ein Signal zurück, das das gesamte Params-Objekt enthält:',
  'injectParams.example2Title': 'Beispiel 2: Einzelparameter ermitteln',
  'injectParams.example2Desc':
    'Wenn ein Schlüssel angegeben wird, gibt der Wert des entsprechenden Parameters als Signal zurück:',
  'injectParams.example3Title': 'Beispiel 3: Parameter transformieren',
  'injectParams.example3Desc': 'Parameter mit einer Transform-Funktion transformieren:',
  'injectParams.example4Title': 'Beispiel 4: Mit dem ursprünglichen Wert transformieren',
  'injectParams.example4Desc': 'Transformieren Sie Parameter mit einem Anfangswert und Typ-Konvertierung:',
  'injectParams.example4Callout':
    'Wenn <code>initialValue</code> als Boolean oder Nummer zur Verfügung gestellt wird, muss die Funktion <code>transform</code> den gleichen Typ zurückgeben.',
  'injectParams.example5Title': 'Beispiel 5: Vollständiges Anwendungsbeispiel',
  'injectParams.example5Desc': 'Vollständiges Beispiel mit verschiedenen Nutzungsmustern:',
  'injectParams.example6Title': 'Beispiel 6: Benutzerdefinierte Injektor',
  'injectParams.example6Desc':
    'Geben Sie ein benutzerdefiniertes <code>Injector</code> über das Optionsobjekt an, um auf Routenparameter außerhalb eines Umgebungsinjektionskontextes zuzugreifen (z. B. innerhalb komposierbarer Helferfunktionen oder dynamischer Dienste):',
  'injectParams.title': 'injectParams',
  'injectParams.overview':
    'Die <code>injectParams</code>-Funktion bietet eine reaktive Signale für Route-Parameter, die automatisch aktualisiert werden, wenn die Navigation erfolgt.',
  'injectParams.apiSummary': 'Injects und transformiert Route-Parameter als reaktive Signale.',
  'injectParams.paramKeyOrTransform':
    'Wenn ein String bereitgestellt wird, gibt der Wert dieses Route-Parameters zurück. Wenn eine Funktion bereitgestellt wird, verarbeitet er alle Route-Parameter. Falls weggelassen, gibt er alle Parameter zurück.',
  'injectParams.paramOptions': 'Konfigurationsobjekt mit Transformationsfunktion, initialValue und/oder Injektor.',
  'injectParams.returnsDesc': 'Ein Signal mit dem Routenparameter value(s) oder transformiertem Ergebnis.',
  'injectParams.usagePatterns': 'Verwendungsmuster',
  'injectParams.pattern1': 'Keine Argumente: Gibt Signal mit allen Routenparametern zurück',
  'injectParams.pattern2':
    'String-Taste: Gibt Signal mit spezifischem Parameterwert zurück (oder Null, wenn nicht vorhanden)',
  'injectParams.pattern3': 'Transform-Funktion: Gibt Signal mit transformierten Parametern zurück',
  'injectParams.pattern4': 'Mit Optionen: Ermöglicht die Umwandlung von Anfangswert und Typ',
  'injectQueryParams.title': 'injectQueryParams',
  'injectQueryParams.overview':
    'Die <code>injectQueryParams</code>-Funktion bietet eine reaktive Signale für URL Abfrageparameter.',
  'injectQueryParams.apiSummary': 'Injects und transformiert Route-Abfrageparameter als reaktive Signale.',
  'injectQueryParams.paramKeyOrTransform':
    'Wenn ein String bereitgestellt wird, gibt der Wert dieses Abfrageparameters zurück. Wenn eine Funktion bereitgestellt wird, verarbeitet er alle Abfrageparameter. Falls weggelassen, gibt er alle Abfrageparameter zurück.',
  'injectQueryParams.paramOptions': 'Konfigurationsobjekt mit Transformationsfunktion, initialValue und/oder Injektor.',
  'injectQueryParams.returnsDesc': 'Ein Signal mit dem Abfrageparameter value(s) oder transformiertem Ergebnis.',
  'injectQueryParams.example1Title': 'Beispiel 1: Alle Abfrageparameter abrufen',
  'injectQueryParams.example1Desc': 'Erhalten Sie alle Abfrageparameter als Signal:',
  'injectQueryParams.example2Title': 'Beispiel 2: Einzelabfrageparameter ermitteln',
  'injectQueryParams.example2Desc': 'Holen Sie sich einen bestimmten Abfrageparameter nach Namen:',
  'injectQueryParams.example3Title': 'Beispiel 3: Abfrageparameter transformieren',
  'injectQueryParams.example3Desc': 'Transformieren Sie Abfrageparameter mit einer Transform-Funktion:',
  'injectQueryParams.example4Title': 'Beispiel 4: Mit dem ursprünglichen Wert transformieren',
  'injectQueryParams.example4Desc': 'Transformieren Sie Abfrageparameter mit einem Anfangswert und Typ-Konvertierung:',
  'injectQueryParams.example5Title': 'Beispiel 5: Vollständiges Anwendungsbeispiel',
  'injectQueryParams.example5Desc': 'Vollständiges Beispiel mit verschiedenen Nutzungsmustern:',
  'injectQueryParams.example6Title': 'Beispiel 6: Benutzerdefinierte Injektor',
  'injectQueryParams.example6Desc':
    'Geben Sie ein benutzerdefiniertes <code>Injector</code> über das Optionsobjekt an, um auf Routenabfrageparameter außerhalb eines Umgebungsinjektionskontextes zuzugreifen (z. B. innerhalb komposierbarer Hilfsfunktionen oder dynamischer Dienste):',
  'createTrigger.title': 'createTrigger',
  'createTrigger.overview':
    'Die <code>createTrigger</code>-Funktion bietet eine Möglichkeit, manuell Signal-Re-Berechnungen zu initiieren, indem sie den ausgelösten Signal referenziert. Ähnlich wie ein RxJS Subject, wenn <code>next()</code> aufgerufen wird, wird der Zähler-Signal erhöht und die abhängigen Effekte oder berechneten Signale werden benachrichtigt.',
  'createTrigger.apiSummary':
    'Erstellt ein Trigger-Signal, das verwendet werden kann, um manuell Signal-Re-Berechnungen zu initiieren.',
  'createTrigger.propValue':
    'Ein Signal, das die Anzahl der Male zurückgibt, die der Trigger aufgerufen wurde (startet bei 0).',
  'createTrigger.propNext': 'Eine Methode zum Auslösen der Signalaktualisierung.',
  'createTrigger.returnsDesc': 'Ein Objekt, das Wertsignal und next() Trigger-Methode ausgibt.',
  'createTrigger.example1': 'Beispiel 1: Grundlegende Verwendung',
  'createTrigger.example1Desc':
    'Erstellen Sie einen Trigger und verwenden Sie ihn zum manuellen Triggern von Signalumrechnungen:',
  'createTrigger.example2': 'Beispiel 2: Bedingte Wirkung',
  'createTrigger.example2Desc':
    'Verwenden Sie den Trigger-Wert bedingt, um das Laufen bei Initialisierung zu verhindern:',
  'createTrigger.btnSeeConsole': 'Siehe Konsolenprotokoll',
  'createTrigger.callout':
    "Anfangs ergibt <code>createTrigger's value()</code> 0. Wenn <code>next</code> explizit aufgerufen wird, fügt der Wert 1 hinzu.",
  'pageContainer.title': 'Container-Seite',
  'pageContainer.overview':
    'Der <code>cll-page-container</code>-Komponente bietet eine standardisierte, reaktive Seite-Schablonen über Clarity Anwendungen. Es umfasst uniforme Titel-Typografie, flüssige Padding und konsistente Abstände, während es ein Inhaltsprojektionsloch für willkürliche Ansichten, Karten, Formulare und Gitter bietet.',
  'pageContainer.example1': 'Beispiel 1: Basic Page Container',
  'pageContainer.example1Desc':
    'Legen Sie einen obligatorischen Titel ein und projizieren Sie beliebige Ansichtselemente in den Hauptseite-Slot.',
  'pageContainer.example1Badge': 'Seite Shell',
  'pageContainer.example2': 'Beispiel 2: Benutzerdefinierter Abstand & maximale Breiten',
  'pageContainer.example2Desc':
    'Geben Sie Clarity Layout oder benutzerdefinierte Utility-Klassen an customClass, um Layoutdichte zu steuern.',
  'pageContainer.example2Badge': 'Antwort',
  'pageContainer.example3': 'Beispiel 3: Dynamisches HTML Markup im Seitentitel',
  'pageContainer.example3Desc':
    'Die Titeleingabe rendert über innerHTML und ermöglicht Badges, Statusindikatoren oder Tags direkt im Header.',
  'pageContainer.example3Badge': 'HTML Titel',
  'pageContainer.demoUserManagement': 'Benutzerverwaltung',
  'pageContainer.demoBodyContent': 'Seitenkörperinhalt, der innerhalb des Standard-Slots gerendert wird.',
  'pageContainer.demoClusterSettings': 'Clustereinstellungen',
  'pageContainer.demoConfigured': 'Konfiguriert mit benutzerdefinierten Styling-Klassen.',
  'pageContainer.demoAuditLog': "Prüfprotokoll <span class='badge badge-info'>Live</span>",
  'pageContainer.demoLogStream': 'Protokolleinträge streamen hier in Echtzeit.',
  'pageContainer.apiSummary': 'Standardisierte Seite-Umhüllung mit reaktiven Margen und Header-Typografie.',
  'pageContainer.inputTitle': 'Der Titel wird oben im Container angezeigt. Rendered via [innerHTML].',
  'pageContainer.inputCustomClass':
    'Zusätzliche CSS-Klassen, die direkt auf das Container Root-Element angewendet werden.',
  'pageContainer.contentProjectionDesc':
    'Standard <ng-content /> Steckplatz für die Platzierung aller Hauptseite Inhalt unter den Titel.',
  'alert.title': 'Warnung',
  'alert.overview':
    'Warnungen sind Bannern, die die Aufmerksamkeit des Nutzers auf wichtige Nachrichten lenken. Visuelle Elemente wie Ikone und Farbe kennzeichnen den Typ und die Dringlichkeit der Informationen. Verwenden Sie Warnungen, um kritische Informationen bereitzustellen, die unverzügige Aufmerksamkeit des Nutzers im aktuellen Kontext erfordern.',
  'alert.example1': 'Beispiel 1: API-Fehlerantwort anzeigen',
  'alert.example1Desc':
    'Wenn Sie Fehlerantworten von APIs anzeigen, verwenden Sie die Fehlereingabe, um Fehlerdetails zu übergeben. Die Warnung zeigt die Fehlermeldung vom Antwortobjekt an oder fällt auf HttpErrorResponse zurück.',
  'alert.example1Badge': 'API-Fehler',
  'alert.example2': 'Beispiel 2: Anzeige benutzerdefinierter Inhalte',
  'alert.example2Desc':
    'Der Inhalt wird mit innerHTML gerendert, was eine reiche Formatierung und eingebettete HTML-Tags über verschiedene Alarmstufen ermöglicht.',
  'alert.example2Badge': 'Reicher Text',
  'alert.example3': 'Beispiel 3: Inhaltliche Projektion',
  'alert.example3Desc':
    'Die Alert-Komponente unterstützt die Content-Projektion über ng-content und ermöglicht die Einbindung komplexer HTML-Strukturen und Child-Komponenten.',
  'alert.example3Badge': 'Inhalt',
  'alert.example4': 'Beispiel 4: Kompakte Größenmessung (isSmall)',
  'alert.example4Desc':
    'Verwenden Sie den isSmall-Eingang, um eine platzsparende Kompaktwarnung für Schubladen und kleine Behälter anzuzeigen.',
  'alert.example4Badge': 'Kompakt',
  'alert.example5': 'Beispiel 5: Leichte Warnungen',
  'alert.example5Desc':
    'Verwenden Sie Borderless Lightweight Alarme in Karten, Tabellen und verschachtelten Status-Layouts.',
  'alert.example5Badge': 'Leichtgewicht',
  'alert.example6': 'Beispiel 6: Warnungen auf App-Ebene',
  'alert.example6Desc': 'Legen Sie Hoch-Priorität App-Level-Alarms an der Spitze aller Inhalte und Navigation.',
  'alert.example6Badge': 'App-Ebene',
  'alert.apiSummary':
    'Warnungskomponente, die wichtige Nachrichten mit verschiedenen Typen und Clarity-Themastilen anzeigt.',
  'alert.inputAlertType': 'Einer der Werte: "info", "warning", "success", "danger", "neutral", "loading", "unknown".',
  'alert.inputIsAppLevel': 'Boolesche Flagge für Warnungen auf App-Ebene, die oben im Viewport angezeigt werden.',
  'alert.inputIsSmall': 'Boolesche Flagge für kompakte Größen in engen Behältern oder Schubladen.',
  'alert.inputIsLightweight': 'Boolesche Flagge für leichtes Styling ohne Grenzen.',
  'alert.inputError': 'Ein HttpErrorResponse oder ein Fehlerobjekt zur Anzeige von Fehlerdetails.',
  'alert.inputContent': 'Ein String mit dem Inhalt der Alarmmeldung. Unterstützt HTML-Tags über innerHTML.',
  'alert.inputClosed':
    'Gesteuerter Ein-/Aus-Zustand. false zeigt die Meldung an, true entfernt sie. Unterstützt die [(closed)]-Zweiweg-Bindung.',
  'alert.outputClosedChange':
    'Gibt einen Boolean aus. true, nachdem der Benutzer die Meldung schließt, false, nachdem sie wieder geöffnet wurde.',
  'alert.contentProjectionDesc':
    'Die Komponente unterstützt die ng-Content-Projektion für komplexe HTML-Strukturen und Angular-Komponenten.',
  'alert.wrappingTitle': 'Beispiel 8: Textumbruch',
  'alert.wrappingSentence': 'Prüfen Sie Ihre Netzwerkverbindung und versuchen Sie erneut, den Bericht herunterzuladen.',
  'alert.wrappingDescription':
    'Lange Wörter, URLs und Kennungen werden in Warnungen umbrochen, statt horizontalen Überlauf zu verursachen.',
  'alert.example7': 'Beispiel 7: Schließbare Warnung',
  'alert.example7Desc':
    'Verwenden Sie die Eingabe closable, um einen Schließen-Button anzuzeigen, mit dem Benutzer die Warnung schließen können. Binden Sie [(closed)], um den geöffneten/geschlossenen Zustand zu steuern oder zu beobachten.',
  'alert.example7Badge': 'Schließbar',
  'alert.inputClosable':
    'Boolesches Flag, das einen Schließen-Button anzeigt, sodass Benutzer die Warnung schließen können. Standardmäßig true.',
  'alert.projectionNotice': 'Mehrere Fehler werden wie folgt nach Inhaltsprojektion aufgeführt:',
  'alert.errUndefined': 'Undefiniert kann nicht gelesen werden.',
  'alert.errObject': 'Ein Objekt kann nicht hochgeladen werden.',
  'alert.serverDown': 'Server ist deaktiviert',
  'alert.contentSuccess': 'Ich bin ein erfolgreicher Inhalt',
  'alert.contentInfo': 'Ich bin ein Info-Inhalt',
  'alert.contentWarning': 'Ich bin ein Warninhalt',
  'alert.contentDanger': 'Ich bin ein Risiko-Inhalt',
  'alert.contentHtml': '<strong>Hello Welt</strong>, Ich mag clr-lift!',
  'alert.contentSmall': 'Ich bin ein kleiner Alarm.',
  'alert.contentNeutral': 'Ich bin ein neutraler Inhalt',
  'alert.contentLoading': 'Ich bin ein Ladeinhalt',
  'alert.contentUnknown': 'Ich bin ein unbekannter Inhalt',
  'alert.contentAppLevel': 'Warnung auf App-Ebene von Content-Eingabe',
  'alert.contentAppProjection': 'Warnung auf App-Ebene von der Projektion',
  'alert.btnView': 'Ansicht',
  'callout.title': 'Callout',
  'callout.overview':
    'Die <code>cll-callout</code>-Komponente zeigt ein Informationsfenster an, das darauf abzielt, wichtige Hinweise, Tipps, Warnungen oder Voraussetzungen mit reaktiven Icons und Themawahrheit zu betonen.',
  'callout.example1': 'Beispiel 1: Grundlegendes informatives Callout',
  'callout.example1Desc': 'Einfache Textnachrichten oder Hervorhebungen mittels Standard-Content-Projektion.',
  'callout.example2': 'Beispiel 2: Listen und Links',
  'callout.example2Desc': 'Callouts unterstützen formatierte Listen und Hyperlinks nahtlos.',
  'callout.example3': 'Beispiel 3: Umfangreicher Inhalt mit Überschriften und Badges',
  'callout.example3Desc': 'Kombinieren Sie Header, Absätze und Clarity-Badges im Callout.',
  'callout.example1Note': 'Bitte beachten Sie, dass alle Konfigurationsänderungen sofort wirksam werden.',
  'callout.example2Theme': 'Unterstützt sowohl helle als auch dunkle Themen automatisch.',
  'callout.example2Docs': 'Weitere Details finden Sie in der Clarity Design System Dokumentation.',
  'callout.example3Tip': 'Pro-Tipp für Produktionseinsätze',
  'callout.example3DescText':
    'Sicherstellen, dass Ressourcengrenzen explizit konfiguriert werden, bevor der Rollout-Prozess ausgelöst wird.',
  'callout.example3LabelDeployment': 'Einsatz',
  'callout.example3LabelValidated': 'Geprüft',
  'themeToggle.title': 'Design-Umschalter (Theme Toggle)',
  'themeToggle.exercise':
    'Wechseln Sie das Design und laden Sie neu: ThemeService speichert cds-theme in localStorage und setzt es am Dokumentkörper. Beide Steuerelemente teilen den Dienst. changeTheme meldet die Umschaltaktion, nicht Dienstaufrufe.',
  'themeToggle.overview':
    'Die <code>cll-theme-toggle</code>-Komponente und die <code>ThemeService</code> ermöglichen einen reibungslosen Wechsel zwischen dem Clarity-Hell- und Dunklemodus mit Signal-Reaktivität und localStorage-Persistenz.',
  'themeToggle.callout':
    'Die Schaltfläche Umschalten macht automatisch ein Mond-Symbol im Lichtmodus und ein Sonnen-Symbol im Dunkelmodus, einschließlich lokalisierter Tooltips und zugänglicher Arien-Label-Ansagen.',
  'themeToggle.example1Badge': 'Interaktives Umschalten',
  'themeToggle.example1Desc':
    'Klicken Sie auf die Schaltfläche Umschalten, um Themen zu wechseln und die reaktive Ereignisemission zu beobachten:',
  'themeToggle.currentTheme': 'Aktuelles Thema Signal:',
  'themeToggle.inspectorTitle': 'Thema Signal Inspektor',
  'themeToggle.inspectorDesc': 'Live-Status synchronisiert mit document.body und localStorage',
  'themeToggle.example2Badge': 'Programmatische Steuerung',
  'themeToggle.example2Desc':
    'Verwenden Sie ThemeService, um das aktuelle Thema reaktiv oder programmatisch ein bestimmtes Thema zu lesen:',
  'themeToggle.setLight': 'Licht-Thema festlegen',
  'themeToggle.setDark': 'Dunkles Thema festlegen',
  'themeToggle.example3': 'Beispiel 3: CSS / SCSS-Selektoren für das Thema Styling',
  'themeToggle.example3Desc':
    'Komponenten und globale Stile können [cds-theme="dark"] auf den Körper oder über :host-context([cds-theme="dark"]) zielen:',
  'themeToggle.serviceSummary':
    'Injizierbarer Dienst, der in root zur Verwaltung des Anwendungsthemazustands bereitgestellt wird.',
  'spinner.title': 'Spinner',
  'spinner.overview':
    'Ein Spinner ist ein visueller Indikator für einen laufenden, vom Nutzer ausgelösten Prozess. Die Clarity hat zwei Arten von Spinners, jeder mit seinem eigenen Verwendungsfall: <strong>-Seiten-Spinners</strong> für die Verfolgung des Fortschritts eines Prozesses, der mit einer ganzen Seite verbunden ist, und <strong>-Inlin-Spinners</strong> für die Verfolgung des Fortschritts eines Prozesses, der mit einem spezifischen Komponenten verbunden ist.',
  'spinner.example1': 'Beispiel 1: Standard-Spinner',
  'spinner.example1Desc': 'Der Standard-Spinner ist zentriert, groß und hat eine Blockanzeige.',
  'spinner.example2': 'Beispiel 2: Größenvariationen',
  'spinner.example2Desc': 'Spinner können in verschiedenen Größen angezeigt werden: groß (Standard), mittel und klein.',
  'spinner.example3': 'Beispiel 3: Ausrichtungsoptionen',
  'spinner.example3Desc': 'Kontrollieren Sie die Ausrichtung des Spinners mit dem Center-Eingang.',
  'spinner.example4': 'Beispiel 4: Benutzerdefiniertes Styling',
  'spinner.example4Desc': 'Benutzerdefinierte CSS Klassen auf den Spinner für zusätzliche Styling.',
  'spinner.example5': 'Beispiel 5: Inline Spinner',
  'spinner.example5Desc':
    'Verwenden Sie die Inline-Eingabe, um den Spinner als Inline-Block-Element anzuzeigen, nützlich zum Ausrichten von Spinnern innerhalb von Text oder anderen Inline-Elementen.',
  'spinner.large': 'Groß (Standard):',
  'spinner.medium': 'Mittel:',
  'spinner.small': 'Klein:',
  'spinner.centered': 'Zentriert (Standard):',
  'spinner.leftAligned': 'Links gerichtet:',
  'spinner.loading': 'Wird geladen...',
  'tooltip.title': 'Tooltip',
  'tooltip.overview':
    'Die Tooltip-Komponente bietet eine flexible Möglichkeit, zusätzliche Informationen, Hinweise oder interaktive Inhalte anzuzeigen. Sie unterstützt Hover- und Kopieraktionen innerhalb des Inhaltspopups, konfigurierbare Verzögerungsoptionen, automatische Positionierung, Fokus-Verfolgung für Barrierefreiheit, Klick außerhalb der Interaktion, Tastaturoperationen und Unterstützung für den Dunklemodus.',
  'tooltip.example1': 'Beispiel 1: Basic Tooltip',
  'tooltip.example1Desc':
    'In dieser Verwendung können Sie einfach einen Tooltip hinzufügen, indem Sie den Inhalt direkt oder über die Attribut-Direktive cllTooltipContent angeben. Weitere Konfigurationen wie Versteckverzögerung und Breite können nach Ihren Anforderungen angepasst werden.',
  'tooltip.example2': 'Beispiel 2: Tooltip mit dynamischem Inhalt',
  'tooltip.example2Desc':
    'Tooltip akzeptiert dynamische Inhalte, die über Angular-Vorlagen bereitgestellt werden. Sie können Vorlagen mit ng-template angeben und für die dynamische Anzeige an die Tooltip-Komponente binden.',
  'tooltip.example3': 'Beispiel 3: Dynamische Komponentenerstellung',
  'tooltip.example3Desc':
    'Tooltip kann dynamisch erstellte Angular Komponenten mit ComponentRef oder Komponententyp rendern.',
  'tooltip.example4': 'Beispiel 4: Tooltip-Positionen',
  'tooltip.example4Desc':
    'Unterstützt 12 verschiedene Platzierungsorientierungen mit intelligenter Kollisionserkennung.',
  'tooltip.apiSummary':
    'Direktive zum Hinzufügen von Tooltip-Funktionen zu Elementen mit automatischer Positionierung und Kollisionserkennung.',
  'tooltip.basic1': 'Basis-Tooltip 1',
  'tooltip.basic2': 'Basic Tooltip 2 mit Verzögerung 500ms',
  'tooltip.empty': 'Leerer Inhalt wird keine Tooltip anzeigen',
  'tooltip.templateHover': 'TemplateRef Beispiel Hover',
  'tooltip.templateText': 'Ein tolles Tooltip:',
  'tooltip.templateCallout': 'Sie können auch eine Komponente in ng-Template einfügen',
  'tooltip.contextCallout':
    'cllTooltipContentContext ist optional, es ist der Kontext, der beim Erstellen der Ansicht an das ng-Template übergeben wird.',
  'tooltip.componentRefHover': 'Beispiel der Komponente Ref',
  'toast.title': 'Toast',
  'toast.overview':
    'Toast-Nachrichten dienen als nutzerfreundliche Methode, um Ereignisse mittlerer Priorität zu kommunizieren, die der Nutzer später beziehen möchte. Diese Nachrichten erscheinen kurzzeitig auf dem Bildschirm und können in einem Benachrichtigungspaneel gespeichert werden, bis sie geschlossen oder abgelaufen sind.',
  'toast.example1': 'Beispiel 1: Toast-Container einrichten',
  'toast.example1Desc':
    'Um Toast-Nachrichten zu implementieren, importieren Sie ToastContainerComponent aus clr-lift und schließen <cll-toast-container [timeoutSeconds]="8" /> in Ihre Root-Komponente ein.',
  'toast.example2': 'Beispiel 2: Toast mit addToast erstellen',
  'toast.example2Desc':
    'Verwenden Sie addToast, um ein Toast-Objekt mit erforderlichen Eigenschaften (Titel und Beschreibung) und optionalen Konfigurationen zu übergeben.',
  'toast.example3': 'Beispiel 3: Kurzhand APIs',
  'toast.example3Desc':
    'Vier Shorthand APIs werden zur Erstellung von Toasts mit unterschiedlichen Statustypen bereitgestellt:',
  'toast.serviceSummary': 'Service zur Erstellung und Verwaltung von Toast-Benachrichtigungen.',
  'toast.guidelinesTitle': 'Nutzungsrichtlinien',
  'toast.doTitle': 'Sie können:',
  'toast.do1':
    'Navigation bereitstellen: Fügen Sie einen Link oder einen Standort für Benutzer ein, um vom Toast aus zu navigieren.',
  'toast.do2':
    'Relative Zeitstempel verwenden: Anzeige von Zeitstempeln relativ zum Benutzer (z.B. "vor einer Stunde" anstelle eines absoluten Datums).',
  'toast.do3':
    'Keep Titles Short: Verwenden Sie einen kurzen, prägnanten Titel (max 35 Zeichen), der die High-Level-Nachricht schnell vermittelt.',
  'toast.do4':
    'Craft Consumable Beschreibungen: Halten Sie die Beschreibungen prägnant (max 156 Zeichen) für den einfachen Verbrauch.',
  'toast.dontTitle': 'Nicht:',
  'toast.dont1':
    'Verwenden Sie "Schließen" als Aktion: Klicken Sie auf die Schaltfläche Schließen, um den Toast zu schließen.',
  'toast.dont2':
    'Overcrowd Actions: Toast-Nachrichten auf maximal 2 Aktionen beschränken; die wichtigsten priorisieren.',
  'toast.dont3':
    'Objekt-Identifier im Titel mit einbeziehen: Vermeiden Sie die Verwendung von Objekt-Identifier im Titel; verwenden Sie sie nur in der Beschreibung.',
  'toast.dont4':
    'Icons hinzufügen: Um Klarheit zu erhalten, sollten Sie keine Icons zu den Toast-Nachrichten hinzufügen.',
  'toast.dont5':
    'Irrelevante Toasts anzeigen: Toasts nur dann anzeigen, wenn die Information für den Benutzer noch relevant ist.',
  'toast.optionsTitle': 'ToastOptions Schnittstelle',
  'toast.containerSummary':
    'Container-Komponente, die alle Toast-Benachrichtigungen enthält. Sollte nur einmal in Ihrer Anwendung erscheinen.',
  'multiAlerts.title': 'Warnungen (mehrfach)',
  'multiAlerts.overview':
    'Häufig ist eine Darstellung mehrerer Warnungen erforderlich, insbesondere solcher, die auf der Anwendungsebene positioniert sind. Die clr-lift-Bibliothek bietet zwei grundlegende Hilfsfunktionen: <code>AlertContainerComponent</code> und <code>AlertService</code>, um Warnungen programmatisch hinzuzufügen, zu entfernen und zu verwalten.',
  'multiAlerts.example1': 'Beispiel 1: Alarm-Container einrichten',
  'multiAlerts.example1Desc':
    'Importieren Sie AlertContainerComponent und schließen Sie <cll-alert-container /> oberhalb des Clarity-Header-Tags im Hauptcontainer ein.',
  'multiAlerts.example2': 'Beispiel 2: Grundbenutzung',
  'multiAlerts.example2Desc':
    'Importieren Sie AlertService und verwenden Sie die addAlert(), deleteAlert() oder clearAlerts() Methoden zur effektiven Verwaltung von Alarmen.',
  'multiAlerts.example3': 'Beispiel 3: Erweiterte Verwendung mit interaktiven Elementen',
  'multiAlerts.example3Desc':
    'Legen Sie interaktive Elemente (wie Schaltflächen oder Links) an beliebiger Stelle in Ihrer Nachricht, indem Sie Inhalte mit targetSelector verwenden, oder stellen Sie strukturierte Aktionstasten zur Verfügung.',
  'multiAlerts.example4': 'Beispiel 4: Interaktive Demo',
  'multiAlerts.example4Desc':
    'Versuchen Sie, verschiedene Arten von Alarmen hinzuzufügen und Alarme mit den folgenden Schaltflächen zu löschen:',
  'multiAlerts.serviceSummary': 'Service für die Verwaltung mehrerer Warnungen programmatisch.',
  'multiAlerts.alertTypeTitle': 'Warnungsart',
  'multiAlerts.containerSummary':
    'Container-Komponente, die alle Alarme anzeigt. Sollte über dem Clarity-Header-Tag im Hauptcontainer platziert werden.',
  'fileReader.title': 'Dateileser',
  'fileReader.firstTask':
    'Wählen Sie eine Textdatei und leeren Sie anschließend das Formular. Eine leere Auswahl ist ungültig; Zertifikatsgrenzen und Parsefehler folgen im nächsten Beispiel.',
  'fileReader.overview':
    'Die <code>FileReaderComponent</code> ermöglicht es Ihnen, die Inhalte von Textdateien einfach zu durchschauen und zu lesen. Sie unterstützt die Dateiauswahl, den Inhalt als einfacher Text oder als base64-codierter String zu lesen, die Überprüfung der Dateigröße und die Auslösung von Ereignissen, wenn Dateien ausgewählt oder entfernt werden.',
  'fileReader.example1': 'Beispiel 1: Grundlegender Dateileser',
  'fileReader.example1Desc': 'Grundlegende Verwendung mit Form Control Integration:',
  'fileReader.example2': 'Beispiel 2: Certificate File Reader mit Validierung',
  'fileReader.example2Desc': 'Dateileser mit Zertifikatsvalidierung und Zertifikatssignpostanzeige:',
  'fileReader.apiSummary': 'Komponente zur Durchsicht und zum Lesen von Dateien mit Validierungsfunktionen.',
  'fileReader.feature1': 'Datei-Browsing und Auswahl',
  'fileReader.feature2': 'Inhalt lesen als Klartext oder base64 kodierte Zeichenkette',
  'fileReader.feature3': 'Validierung der Dateigröße',
  'fileReader.feature4': 'Fehlerbehandlung von Inhalten',
  'fileReader.feature5': 'Integration der Formsteuerung',
  'keyValueInputs.title': 'Wichtigste Werteeingaben',
  'keyValueInputs.overview':
    'Die <code>KeyValueInputsComponent</code> ist eine Angular-Komponente, die die Eingabe von Schlüssel-Wert-Paaren erleichtert. Sie bietet eine dynamische Form, die es den Benutzern ermöglicht, Schlüssel-Wert-Paare hinzuzufügen, zu bearbeiten und zu entfernen, mit FormArray-Integration, Echtzeitvalidierung und intuitiver Tastaturnavigation.',
  'keyValueInputs.example1': 'Beispiel 1: Grundlegende Verwendung',
  'keyValueInputs.example1Desc':
    'Erstellen Sie ein Formular mit einem FormArray und verwenden Sie KeyValueInputsComponent, um Schlüssel-Wert-Paare zu verwalten:',
  'keyValueInputs.example2': 'FormArray: einzelne Zeilen bearbeiten',
  'keyValueInputs.example2Desc':
    'Versuchen Sie, Schlüssel-Wert-Paare in der folgenden Form hinzuzufügen, zu bearbeiten und zu entfernen:',
  'keyValueInputs.callout':
    'Erfahren Sie, wie das KeyValueInputsComponent das UniqueValidator nutzt, um Validierungen gegen Schlüsselkontrollen durchzuführen. Klicken Sie hier, um zu erfahren, wie Einzigartigkeit in Schlüsseleingabefeldern durchgesetzt wird.',
  'keyValueInputs.formOutput': 'Ihre Formularwertausgabe:',
  'keyValueInputs.keyHelper': 'Laufzeit-Eigenschaftsschlüssel',
  'keyValueInputs.valueHelper': 'Laufzeit-Eigenschaftswert',
  'keyValueInputs.addText': 'Schlüsselwert hinzufügen',
  'keyValueInputs.apiSummary': 'Komponente zur Verwaltung dynamischer Schlüssel-Wert-Paare in Angular-Formularen.',
  'statusIndicator.title': 'Statusindikator',
  'statusIndicator.overview':
    'Die <code>StatusIndicatorComponent</code> zeigt einen Status-Indikator mit einem Icon und Text an. Sie unterstützt verschiedene Statusarten (Fehler, Erfolg, Warnung, Unbekannt, Inaktiv, Ausstehend), anpassbare Icon-Größen und optionale Tipps für zusätzlichen Kontext.',
  'statusIndicator.example1': 'Beispiel 1: Grundlegende Verwendung',
  'statusIndicator.example1Desc': 'Anzeige von Statusanzeigen mit verschiedenen Statustypen und Symbolgrößen:',
  'statusIndicator.example2': 'Beispiel 2: Mit Tooltip',
  'statusIndicator.example2Desc':
    'Hinzufügen von Tooltips zu Statusindikatoren für weitere kontextuelle Informationen:',
  'statusIndicator.types': 'Statustypen',
  'statusIndicator.iconSizeTshirt': 'Größe der Icons (T-Shirt-Größe)',
  'statusIndicator.iconSizeNumber': 'Symbolgröße (Anzahl)',
  'statusIndicator.statusError': 'Fehler',
  'statusIndicator.statusSuccess': 'Erfolg',
  'statusIndicator.statusWarning': 'Warnung',
  'statusIndicator.statusUnknown': 'Unbekannt',
  'statusIndicator.statusInactive': 'Nichterwerbstätigkeit',
  'statusIndicator.statusPending': 'In Vorbereitung',
  'statusIndicator.tooltipError': 'den Fehlergrund beschreiben',
  'statusIndicator.tooltipSuccess': 'Status ist Erfolg',
  'statusIndicator.tooltipWarning': 'Status ist Warnung',
  'statusIndicator.tooltipUnknown': 'unbekannter Status',
  'statusIndicator.tooltipInactive': 'Nichterwerbsstatus',
  'statusIndicator.tooltipPending': 'einige noch ausstehende geschehen',
  'statusIndicator.apiSummary': 'Komponente zur Anzeige von Status-Indikatoren mit Icons und Text.',
  'certificate.title': 'Zertifikats-Viewer',
  'certificate.overview':
    'Die <code>CertificateSignpostComponent</code>, eine Angular-Komponente, interpretiert eine PEM-String, um den Inhalt des Zertifikats anzuzeigen, wenn auf das Zertifikat-Icon geklickt wird. Sie ist nahtlos mit Clarity integriert und zeigt kritische Details wie Zertifikatsstatus, Gültigkeitsdauer, Ausstellerinformationen und Hashwerte an.',
  'certificate.example1': 'Beispiel 1: Parsing Raw PEM',
  'certificate.example1Desc': 'Parsen und zeigen Sie eine rohe PEM-Zertifikat-String:',
  'certificate.example2': 'Beispiel 2: Parsing PEM (Base64 codiert)',
  'certificate.example2Desc':
    'Wenn PEM-Strings Base64 kodiert sind, schalten Sie pemEncoded ein, um vor dem Parsen zu dekodieren:',
  'certificate.viewerFields.subject': 'Antragsteller',
  'certificate.viewerFields.issuer': 'Aussteller',
  'certificate.viewerFields.serialNumber': 'Seriennummer',
  'certificate.viewerFields.notBefore': 'Gültig ab',
  'certificate.viewerFields.notAfter': 'Gültig bis',
  'certificate.viewerFields.signatureAlgorithm': 'Signaturalgorithmus',
  'certificate.viewerFields.subjectAltName': 'Alternative Antragstellernamen',
  'certificate.viewerFields.subjectKeyIdentifier': 'Subject Key Identifier',
  'certificate.viewerFields.md5': 'MD5-Fingerabdruck',
  'certificate.viewerFields.sha1': 'SHA-1-Fingerabdruck',
  'certificate.viewerFields.sha256': 'SHA-256-Fingerabdruck',

  'certificate.samples.chainDeep': 'Kette — Leaf → Intermediate-CA → Root (tief verschachtelt)',
  'certificate.viewerChainTitle': 'Zertifikatskette',

  'certificate.samplesTitle': 'Beispielzertifikate',
  'certificate.samplesDesc':
    'Wählen Sie ein Zertifikat nach Rolle (Root, Intermediate-CA, Leaf) und Schlüsselalgorithmus. Das Signpost parst RSA-, ECDSA- und Ed25519-Zertifikate auf dieselbe Weise.',
  'certificate.samplesSelectLabel': 'Beispielzertifikat',
  'certificate.samples.realRootRsa': 'Root-CA — RSA 2048 (öffentlicher DigiCert-Root)',
  'certificate.samples.rootRsa': 'Root-CA — RSA 2048 (selbstsigniertes Demo)',
  'certificate.samples.rootEc': 'Root-CA — ECDSA P-256 (selbstsigniertes Demo)',
  'certificate.samples.intermediateEc': 'Intermediate-CA — ECDSA P-256 (vom RSA-Root signiert)',
  'certificate.samples.leafRsa': 'Leaf — RSA 2048 mit SANs (von der ECDSA-Root signiert)',
  'certificate.samples.leafEc': 'Leaf — ECDSA P-256 mit SANs (vom RSA-Root signiert)',
  'certificate.samples.leafExpired': 'Leaf — RSA (abgelaufen, zeigt den Gefahrenstatus)',
  'certificate.viewerTitle': 'Eigenen Viewer bauen',
  'certificate.viewerDesc':
    'Das Signpost besteht aus öffentlichen Hilfsfunktionen, die Sie in eigenen Tools wiederverwenden können: PEM (oder dessen Base64-Kodierung) in Zertifikatsfelder parsen, die DER-Bytes hashen und DER zurück zu PEM kodieren.',
  'certificate.viewerPemLabel': 'Zertifikat-PEM',
  'certificate.viewerParse': 'Parsen',
  'certificate.viewerReset': 'Zurücksetzen',
  'certificate.viewerInvalid': 'Diese Eingabe ist kein parsbares Zertifikat.',
  'certificate.viewerResultsTitle': 'Geparstes Zertifikat',
  'certificate.viewerEncodedPem': 'DER des ersten Zertifikats mit pemEncodeDer zurück zu PEM kodiert',
  'certificate.viewerCodeTitle': 'Die Hilfsfunktionen hinter dem Viewer',
  'certificate.viewerCodeDesc':
    'Die Parse-Aktion oben verwendet dieselbe öffentliche API, die Sie in einem eigenen Zertifikats-Viewer nutzen würden:',
  'certificate.utilitiesTitle': 'Zertifikats-Hilfsfunktionen',
  'certificate.utilitiesDesc': 'Aus <code>clr-lift</code> exportiert für eigene Zertifikatswerkzeuge.',
  'certificate.utilityParse':
    'Parst PEM (roh oder base64-kodiert) in Subject-, Issuer-, Gültigkeits-, SAN-, SKI- und Signaturalgorithmus-Felder.',
  'certificate.utilityExtractDer':
    'Extrahiert die rohen DER-Bytes aus PEM-Armor, einem base64-kodierten PEM-String oder rohem DER-Text.',
  'certificate.utilityPemEncode':
    'Kodiert DER-Bytes zurück in einen PEM-String mit 64-Zeichen-Base64-Zeilen; das Gegenstück zu extractDerFromPem.',
  'certificate.utilityDigest': 'MD5-, SHA-1- und SHA-256-Fingerabdrücke (Hex, Großbuchstaben) über die DER-Bytes.',

  'idleDetection.utilOverview':
    'Die Erkennung von Inaktivität ist der Prozess, bei dem die Benutzeraktivität überwacht und bestimmt wird, wann ein Benutzer inaktiv wird. Dies ist besonders nützlich für Anwendungen, bei denen Benutzer fortlaufend angemeldet bleiben müssen, da es dem System ermöglicht,适当的 Maßnahmen zu ergreifen, wenn ein Benutzer die Anwendung nicht mehr nutzt, z. B. den Benutzer vor einem ablaufenden Timeout zu warnen oder ihn nach einer längeren Inaktivität automatisch abzumelden.',
  'idleDetection.utilOverviewDesc':
    'Der Idle Detection Service bietet konfigurierbare Leerlauf- und Timeout-Dauern, automatisches Zurücksetzen der Benutzeraktivität, Ereignisemission für Leerlauf- und Timeout-Phasen und reaktive Programmierunterstützung über RxJS-Beobachtbare.',
  'idleDetection.utilExample1Title': 'Beispiel 1: Idle-Erkennung global konfigurieren',
  'idleDetection.utilExample1Desc':
    'Konfigurieren Sie Leerlauf- und Timeout-Dauern global mit der Konfigurationsklasse:',
  'idleDetection.utilPhaseCallout':
    'Es gibt zwei Phasen der Leerlauferkennung: die <strong>idle-Detektionsphase</strong> und die <strong>timeout Phase</strong>.',
  'idleDetection.utilPhase1':
    '<strong>-Inaktivitätsphase</strong>: Angenommen, Sie konfigurieren <code>idleDurationInSeconds</code> auf 5 * 60 (5 Minuten). Ab dem Moment, in dem keine Aktivität auf der Website stattfindet, gelangen Sie in diese Phase. Nach 5 Minuten endet die Inaktivitätserkennung, was bedeutet, dass Sie eine lange Zeit inaktiv sind. Sie können sich an den <code>onIdleEnd()</code>-Beobachter anmelden, der zu diesem Zeitpunkt ausgestoßen wird. Sobald diese Phase abgeschlossen ist, gelangen Sie in die zweite Phase.',
  'idleDetection.utilPhase2':
    '<strong>-Timeout-Phase</strong>: Wenn Sie diese Phase betreten, startet der Countdown sofort von dem Wert von <code>timeoutDurationInSeconds</code>. Sie können sich an den <code>onCountDown()</code>-Beobachter anmelden, um den Countdownwert zu erhalten. Wenn der Countdown auf 0 abläuft, endet die <strong>-Timeout-Phase</strong>. Sie können sich an den <code>onTimeoutEnd()</code>-Beobachter anmelden, um zu erfahren, wann die <strong>-Timeout-Phase</strong> endet. Zu diesem Zeitpunkt können Sie den Benutzer abmelden oder andere Aktionen durchführen.',
  'idleDetection.utilExample2Title': 'Beispiel 2: Modulkonfiguration',
  'idleDetection.utilExample2Desc': 'Geben Sie die Konfiguration in Ihrem NgModule an:',
  'idleDetection.utilExample3Title': 'Beispiel 3: Standalone App-Konfiguration',
  'idleDetection.utilExample3Desc': 'Geben Sie die Konfiguration in einer eigenständigen Anwendung an:',
  'idleDetection.utilExample4Title': 'Beispiel 4: IdleDetectionService in Komponente verwenden',
  'idleDetection.utilExample4Desc':
    'Melden Sie sich für die Observables des Dienstes an, um auf untätige Ereignisse zu reagieren:',
  'idleDetection.utilExample5Title': 'Beispiel 5: IdleDetectionComponent verwenden',
  'idleDetection.utilExample5Desc':
    'Wir bieten ein Komponenten in <code>clr-lift</code>, die eine Clarity-Modal-Dialogetraining anzeigt, wenn der Benutzer inaktiv ist. Das Dialogfenster erscheint, wenn die Inaktivitätserkennungphase beendet ist und beginnt zu zählen. Sobald der Countdown beendet ist, können Sie in Ihrem Komponenten die <code>timeout</code>-Handler nutzen, um benutzerdefinierte Logik auszuführen, z. B. den localStorage-Token zu löschen und den Benutzer zur Login-Page zu leiten.',
  'idleDetection.utilExample5ParamDesc':
    'Die Parameter <code>idleDurationInSeconds</code> und <code>timeoutDurationInSeconds</code> sind optional. Wenn diese Parameter übergeben werden, überschreiben sie die von <code>provideIdleDetectionConfig</code> übergebene Konfiguration.',
  'idleDetection.utilDialogPreview': 'Der Dialog sieht wie folgt aus:',
  'idleDetection.title': 'Idle Detection',
  'idleDetection.exercise':
    'Starten Sie und lassen Sie die Seite 3 Sekunden ruhen. Die Warnung zählt 10 Sekunden herunter. Aktivität schließt eine offene Warnung nicht; bestätigen Sie ausdrücklich. Stoppen gibt die Timer frei.',
  'idleDetection.overview':
    'Der <code>cll-idle-detection</code>-Komponenten überwacht die Benutzerinaktivität über DOM-Ereignisse (Mausbewegungen, Tastatureingaben, Scrollen und Berührungen). Wenn die Inaktivitätsdauer abläuft, öffnet es ein zugängliches Clarity-Zählungsdialogfenster und emittiert ein (timeout)-Ereignis.',
  'idleDetection.example1': 'Beispiel 1: Interaktive Idle Dialogsimulation',
  'idleDetection.example1Desc':
    'Starten Sie eine schnelle 3-Sekunden-Simulation, um den Clarity Countdown modal in Aktion anzuzeigen:',
  'idleDetection.example2': 'Beispiel 2: Globale Konfiguration mit provideIdleDetectionConfig',
  'idleDetection.example2Desc':
    'Definieren Sie standardmäßig anwendungsweite Leerlauf- und Timeout-Intervalle in appConfig mit provideIdleDetectionConfig.',
  'idleDetection.apiSummary':
    'Clarity-Modal-Dialogkomponente, die die Sitzungszeitverlustzähler auf Inaktivität anzeigt.',
  'idleDetection.inputIdleDuration':
    'Dauer der Inaktivität in Sekunden vor dem Countdown modal angezeigt wird. Overrides globale Konfiguration, wenn angegeben.',
  'idleDetection.callout':
    'Starten Sie und lassen Sie die Seite 3 Sekunden ruhen. Die Warnung zählt 10 Sekunden herunter. Aktivität schließt eine offene Warnung nicht; bestätigen Sie ausdrücklich. Stoppen gibt die Timer frei.',
  'idleDetection.inputTimeoutDuration':
    'Dauer der Countdown-Phase in Sekunden vor dem Session-Timeout. Überschreibt die globale Konfiguration, falls angegeben.',
  'idleDetection.outputTimeout':
    'Ergibt die Leere, wenn der Countdown 0 erreicht, ohne dass der Benutzer die Bestätigung erhält.',
  'idleDetection.serviceSummary': 'Service zur Überwachung der Benutzeraktivität und zur Erkennung von Leerlaufzeiten.',
  'idleDetection.methodSetConfig':
    'Setzt die Konfiguration der Leerlauferkennung. Überschreibt die globale Konfiguration, falls vorhanden.',
  'idleDetection.methodStartWatching': 'Startet die Überwachung der Benutzeraktivität zur Leerlauferkennung.',
  'idleDetection.methodClearTimers': 'Löscht alle aktiven Timer und stoppt die Überwachung.',
  'idleDetection.methodOnIdleEnd': 'Observable, die emittiert, wenn die Leerlaufphase endet und Countdown beginnt.',
  'idleDetection.methodOnTimeoutEnd': 'Observable, die emittiert, wenn der Timeout Countdown beendet wird.',
  'idleDetection.methodOnCountDown': 'Observable, das die restlichen Sekunden während der Countdown-Phase aussendet.',
  'datagridUtil.title': 'Datagrid Utilities',
  'datagridUtil.overview':
    'Der Clarity-Datagrid emittiert einen Zustand, wenn ein Benutzer mit Pagination, Filtrierung oder Sortierung interagiert. Um die nahtlose Integration mit API-Anfragen zu ermöglichen, verwandelt der convertToHttpParams den Datagrid-Zustand in ein HttpParams-fertiges Abfrageobjekt.',
  'datagridUtil.example1': 'Beispiel 1: Verwendung von convertToHttpParams',
  'datagridUtil.example1Desc':
    'Die Funktion convertToHttpParams verwandelt einen Clarity Datagrid-Status in ein PageQuery-Objekt, das für HttpParams geeignet ist.',
  'datagridUtil.apiSummary':
    'Konvertiert ein Clarity-Datagrid-Zustandsobjekt in ein PageQuery-Objekt, das für HttpParams in API-Anfragen geeignet ist.',
  'datagridUtil.paramState':
    'Das Clarity Datagrid Zustandsobjekt mit Paginierung, Sortierung und Filterinformationen. Kann null für die Anfangslast sein.',
  'datagridUtil.returnsDesc':
    'Ein PageQuery-Objekt mit Seite, pageSize, Sortierrichtung und Filterstring im FIQL-Format.',
  'datagridUtil.propPage': 'Die 1-basierte Seitennummer für die Pagination.',
  'datagridUtil.propPageSize': 'Anzahl der Elemente, die pro Seite angezeigt werden sollen.',
  'datagridUtil.propSortAsc': 'Der zu sortierende Feldname in aufsteigender Reihenfolge.',
  'datagridUtil.propSortDesc': 'Der zu sortierende Feldname in absteigender Reihenfolge.',
  'datagridUtil.propFilter': 'Der Filterausdruck im FIQL-Format formatiert.',
  'dgState.overview':
    'Der <code>dgState</code>-Operator ist ein RxJS-Operator, der darauf abzielt, Clarity-Datagrid-Zustandsveränderungen mit intelligentem Debouncing und Duplikatfilterung zu verwalten. Er bewertet Änderungen im Datagrid-Filtrationszustand und behandelt API-Triggerereignisse effizient. Wenn Filter geändert werden, fügt der Operator vor der Initiation des API-Aufrufs einen 500ms Debounce hinzu, um übermäßige Anfragen bei schnellem Tippen zu verhindern. Für Aktionen wie Sortierung oder Pagination wird der API-Aufruf sofort ohne Verzögerung durchgeführt. Der Operator bietet zudem eine optionale Parameter, um die Verwendung von <code>distinctUntilChanged</code> zu steuern. Wenn aktiviert ist (Standard: <code>true</code>), stellt er sicher, dass keine API-Anfrage initiert wird, wenn der Datagrid-Zustand unverändert bleibt, um redundante Anfragen zu vermeiden.',
  'dgState.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'dgState.example1Desc':
    'Verwenden Sie <code>dgState</code> in Ihrer beobachtbaren Pipeline, um Änderungen des Datagrid-Status effizient zu verwalten:',
  'dgState.example1DataDesc':
    'Nehmen wir an, wir haben einen API, der die folgende Form von Daten für einen servergesteuerten Datagrid zurückgibt:',
  'dgState.example2Title': 'Beispiel 2: Vorlagenimplementierung mit Typsicherheit',
  'dgState.example2Desc': 'Verwenden Sie die async-Pipe mit <code>@if</code> für mehr Typsicherheit:',
  'dgState.example3Title': 'Beispiel 3: Alternative Vorlagenimplementierung',
  'dgState.example3Desc': 'Verwenden Sie die async-Pipe direkt in Ihrer Vorlage:',
  'dgState.example4Title': 'Beispiel 4: Live-Beispiel',
  'dgState.example4Desc':
    'Unten ist ein Arbeitsbeispiel für einen servergesteuerten Datagrid mit dem <code>dgState</code>-Operator:',
  'dgState.calloutPrefix': 'Sie können die ',
  'dgState.calloutSuffix':
    ' Utility-Funktion, um den Datagrid-Zustand in HTTP-Parameter zu konvertieren. Siehe die Dokumentation für weitere Details.',
  'dgState.apiDesc':
    'RxJS-Operator zur Handhabung von Clarity Datagrid-Statustransformationen mit debouncing und optionalem distinctUntilChanged-Verhalten.',
  'dgState.paramDesc':
    '<em>(optional)</em> Ob distinctUntilChanged-Filterung aktiviert werden soll. Standardeinstellung für <code>true</code>. Wenn <code>true</code>, unterdrückt Duplikate Zustände. Wenn <code>false</code>, erlaubt API Anrufe auch für identische Zustände.',
  'dgState.returnsDesc': 'Eine Operator-Funktion, die Datagrid Zustand Emissionen transformiert.',
  'dgState.behavior1':
    'Fügt beim Filterwechsel einen 500ms-Debounce hinzu (um übermäßige API-Aufrufe während des schnellen Tippens zu vermeiden)',
  'dgState.behavior2': 'Macht API Anrufe prompt für Sortierung oder Paginierung Aktionen (kein Bounce)',
  'dgState.behavior3':
    'Optional filtert duplikate aufeinanderfolgende Zustände, wenn <code>enableDistinctUntilChanged</code> <code>true</code> ist',
  'dgState.behavior4': 'Beginnt mit einem Null-Zustand, um erste Lastszenarien zu handhaben',
  'timelineWizard.title': 'Timeline Wizard',
  'timelineWizard.overview':
    'Der TimelineWizard-Komponente ermöglicht die Erstellung von Timeline-basierten Multi-Step-Wizards in Angular-Anwendungen. Jeder Schritt wird durch eine spezielle Komponente dargestellt, die von TimelineBaseComponent erweitert wird, und unterstützt Schrittnavigation, asynchrone Validierung und dynamische Komponentenrendering.',
  'timelineWizard.example1': 'Beispiel 1: Basic Wizard Setup',
  'timelineWizard.example1Desc':
    'Im folgenden Beispiel umfasst der Assistent vier verschiedene Schritte. Das timelineSteps-Array definiert die Reihenfolge der einzelnen Schritte. Drei Schritte beinhalten die Formeingabe und der letzte Schritt fasst die Daten zusammen.',
  'timelineWizard.example2': 'Beispiel 2: Grundlegende Schrittkomponente',
  'timelineWizard.example2Desc':
    'Jede Step-Komponente erweitert TimelineBaseComponent, gibt den entsprechenden Schritttyp an und initialisiert das FormGroup.',
  'timelineWizard.example3': 'Beispiel 3: Benutzerdefinierte Datenmapping',
  'timelineWizard.example3Desc':
    'Wenn sich Ihr FormGroup-Modell von der timelineSteps-Struktur unterscheidet, überschreiben Sie formValueToData und dataToFormValue für bidirektionales Mapping.',
  'timelineWizard.example4': 'Beispiel 4: Advanced Data Mapping mit Key-Value-Inputs',
  'timelineWizard.example4Desc':
    'Erweiterte Anwendungsfall zeigt dataToFormValue und formValueToData Integration mit KeyValueInputsComponent:',
  'timelineWizard.example4Callout':
    'Um mehr über KeyValueInputsComponent zu verstehen, besuchen Sie bitte die Key Value Inputs Dokumentationsseite.',
  'timelineWizard.example5': 'Beispiel 5: Überprüfungsschritt mit API-Einreichung',
  'timelineWizard.example5Desc':
    'Konsolidieren Sie Daten aus vorhergehenden Schritten mit TimelineWizardService und überschreiben Sie next$, um Ihren API-Stream zu erstellen.',
  'timelineWizard.example5Callout':
    'Sie können das next$-Beobachtbare in jedem Schritt anpassen, was sowohl synchrone als auch asynchrone Operationen wie z.B. HTTP-Anfragen ermöglicht.',
  'timelineWizard.componentSummary':
    'Die Hauptkomponente, die für die Verwaltung des Timeline-Assistenten verantwortlich ist.',
  'timelineWizard.baseSummary':
    'Die Basisklasse für alle Step-Komponenten innerhalb des Timeline-Assistenten. Sie bietet wesentliche Eigenschaften und Methoden zur Verwaltung von Assistentenschritten.',
  'timelineWizard.stepSummary':
    'Schnittstelle, die die Eigenschaften eines Schrittes in der Konfiguration des Timeline-Assistenten definiert.',
  'timelineWizard.serviceSummary':
    'Ein Dienst, der den Zustand und die Daten des Timeline-Assistenten über Schrittkomponenten verwaltet.',
  'timelineWizard.playgroundTitle': 'Interaktive Bereitstellung Wizard Spielplatz',
  'timelineWizard.playgroundDesc':
    'Navigieren Sie Schritt für Schritt durch Operator-Konfiguration, Service-Skalierung, Runtime Properties (Key-Value-Editor) und abschließende Bestätigung.',
  'timelineWizard.playgroundBadge': 'Arbeitsablauf für Unternehmen',
  'timelineWizard.requiredInfo': 'Erforderliche Informationen',
  'timelineWizard.configureOperator': 'Operator einrichten',
  'timelineWizard.configureService': 'Dienst einrichten',
  'timelineWizard.configureRuntimeProperties': 'Runtime-Eigenschaften einrichten',
  'timelineWizard.name': 'Bezeichnung',
  'timelineWizard.namespace': 'Namespace',
  'timelineWizard.cpu': 'CPU',
  'timelineWizard.replicas': 'Nachbildungen',
  'timelineWizard.url': 'URL',
  'poll.start': 'Starten',
  'poll.stop': 'Stoppen',
  'poll.overview':
    'Der <code>poll</code>-Operator ist ein benutzerdefinierter RxJS-Operator, der die Prozessvereinfachung beim Polling von APIs zum Erhalt aktueller Daten vereinfacht. Er ermöglicht Entwicklern, Beobachtbarkeiten zu erstellen, die periodisch Daten zu bestimmten Intervallen ausstellen, wodurch die Komplexität des Verwaltens von Polling-Intervallen und API-Anfragen abstrahiert wird. Dieser Operator ist besonders nützlich, wenn in Echtzeit Updates erforderlich sind, aber der Server keine Push-Benachrichtigungen (WebSockets, Server-Sent Events, usw.) unterstützt. Er integriert sich nahtlos mit anderen RxJS-Operatoren, um Entwicklern ermöglichen, reaktive Pipelines für die Behandlung von Datenströmen zu bauen.',
  'poll.example1Title': 'Beispiel 1: Grundgesamtheit',
  'poll.example1Desc':
    'Umfragedaten in einem bestimmten Intervall. Die Umfragefunktion unterstützt Promise, Observable oder primitive Werte:',
  'poll.example2Title': 'Beispiel 2: Umfrage, bis der Zustand erfüllt ist',
  'poll.example2Desc':
    'Verwenden Sie RxJS Operatoren wie <code>takeWhile</code>, um das Polling zu beenden, wenn eine Bedingung erfüllt ist:',
  'poll.example2Callout':
    'Sie können <code>takeUntil</code>, <code>takeWhile</code> oder andere RxJS Operatoren hinzufügen, um zu steuern, wenn das Polling beendet wird.',
  'poll.example3Title': 'Beispiel 3: Umfrage mit initialValue',
  'poll.example3Desc':
    "Standardmäßig ist der poll-Initial-Result <code>&#123;status: 'loading', isLoading: true, error: null, data: null&#125;</code>, was für die Anzeige eines Loaderspinners bequem ist. In einigen Fällen möchten Sie jedoch nicht einen Loaderspinner anzeigen. Sie können <code>initialValue</code> auf einen beliebigen Wert festlegen:",
  'poll.example4Title': 'Beispiel 4: Verzögern Sie die Umfrage',
  'poll.example4Desc':
    'Standardmäßig startet die Umfrage sofort. Verwenden Sie die Option <code>delay</code>, um den Beginn der Umfrage zu verzögern:',
  'poll.example4AltDesc':
    'Alternativ können Sie nach einer Benutzeraktion mit der Abfrage beginnen, indem Sie <code>poll</code> mit anderen RxJS-Betreibern kombinieren:',
  'poll.btnStartPolling': 'Umfrage starten (siehe Konsole)',
  'poll.example5Title': 'Beispiel 5: Aktualisieren der Kraft',
  'poll.example5Desc':
    'Verwenden Sie den <code>forceRefresh</code>-Beobachter oder Signal, um die Ausführung von <code>pollingFn</code> bei Bedarf auszulösen, z. B. in Reaktion auf Benutzeraktionen. Der emittierte Wert aus <code>forceRefresh</code> wird als Eingabe an <code>paramsBuilder</code> (falls vorhanden) oder direkt an <code>pollingFn</code> weitergegeben.',
  'poll.example5SignalTitle': 'Signal-basierte Kraftaktualisierung & Parameter-Vorbehalt',
  'poll.example5SignalDesc':
    '<code>forceRefresh</code> akzeptiert Angular Signals direkt. Wenn mehrere Updates auftreten, während eine Anfrage im Gange ist, lässt <code>exhaustMap</code> Zwischenauslöser fallen, behält aber den neuesten Parameter für das nächste geplante Häkchen.',
  'poll.btnRapidFilters': 'Schnelle Filteränderungen (Burst 3x)',
  'poll.example6Title': 'Beispiel 6: Erweitertes Beispiel - Datagrid mit Umfragen',
  'poll.example6Desc':
    'Das Datagrid unten aktualisiert sich automatisch alle 10 Sekunden. Außerdem wird das API prompt aufgerufen, wenn sich die Eingabe ändert, Filterung, Sortierung oder Pagination ausgelöst wird, begleitet von einem Spinner, der das Laden anzeigt.',
  'poll.searchByFirstName': 'Nach Vornamen suchen',
  'poll.apiDesc':
    'Abfragen von Daten in einem vorgegebenen Intervall und können manuell ausgelöst werden. Gibt ein beobachtbares Ergebnis als AsyncState-Objekt zurück.',
  'poll.paramPollingFn': 'Eine Funktion, die einen Observable, Promise oder primitiven Wert zurückgibt.',
  'poll.paramInterval': 'Das Intervall in Millisekunden zwischen jeder Umfrage.',
  'poll.paramForceRefresh': 'Ein Observable oder Signal, das eine manuelle Aktualisierung auslöst.',
  'poll.paramParamsBuilder':
    'Eine Funktion, die Parameter für die Polling-Funktion basierend auf dem forceRefresh-Wert erstellt.',
  'poll.paramInitialValue': 'Ein anfänglicher AsyncState-Wert.',
  'poll.paramDelay': 'Verzögern Sie sich in Millisekunden, bevor Sie die erste Umfrage starten.',
  'poll.returnsDesc':
    'Ein beobachtbares Objekt, das AsyncState<Data> Objekte mit Status, isLoading, Fehler und Dateneigenschaften ausgibt.',
  'createAsyncState.overview':
    'Der <code>createAsyncState</code>-Operator verwandelt ein Observable vom Typ <code>T</code> in ein Observable vom Typ <code>AsyncState&lt;T&gt;</code>, wobei die Zustände für Laden, Fehler und Daten in einer standardisierten Struktur verpackt werden. Dies eliminiert die Notwendigkeit, separate Variablen für Ladenzustände, Fehler und Daten zu verwalten, wodurch der Codebasis besser organisiert und wartungsfähiger wird.',
  'createAsyncState.interfaceStructure':
    'Die <code>AsyncState</code>-Schnittstellenstruktur, die der Operator zurückgibt:',
  'createAsyncState.example1Title': 'Beispiel 1: Einfache Anfrage',
  'createAsyncState.example1Desc': 'Behandeln Sie eine einzelne API-Anfrage mit Lade- und Fehlerzuständen:',
  'createAsyncState.example2Title': 'Beispiel 2: Mit Rückrufen',
  'createAsyncState.example2Desc': 'Nebenwirkungen für Erfolgs- und Fehlerszenarien hinzufügen:',
  'createAsyncState.example3Title': 'Beispiel 3: Bereitstellung von initialValue',
  'createAsyncState.example3Desc':
    'In Szenarien, in denen Sie erste Daten (z.B. aus dem Routenzustand) haben, können Sie einen Anfangswert angeben, um ein Laden eines Spinners zu vermeiden. Dies ist nützlich, wenn Sie von einer Liste auf eine Detailseite navigieren, auf der Sie bereits einige Daten haben:',
  'createAsyncState.example3Callout':
    "Bei der Bereitstellung von <code>initialValue</code> setzen Sie <code>status: 'idle'</code> und <code>isLoading: false</code>, um das Erscheinen des Ladespinners zu verhindern. Die Daten werden nahtlos aktualisiert, sobald der API-Aufruf abgeschlossen ist.",
  'createAsyncState.example4Title': 'Beispiel 4: Abhängige Anfragen',
  'createAsyncState.example4Desc': 'Verkettung mehrerer Anfragen mit <code>switchMap</code>:',
  'createAsyncState.example5Title': 'Beispiel 5: Verwendung von Vorlagen',
  'createAsyncState.example5Desc': 'Verwenden Sie die async-Pipe in Vorlagen, um verschiedene Zustände zu handhaben:',
  'createAsyncState.apiSummary': 'Verwandelt ein Observable vom Typ T in ein Observable von AsyncState und <T, E>.',
  'createAsyncState.paramObserver':
    'Callback-Funktion oder Beobachterobjekt zum Umgang mit Nebenwirkungen, wenn das beobachtbare Werte oder Fehler aussendet.',
  'createAsyncState.paramInitialValue':
    'Der initiale AsyncState-Wert, der vor dem Beobachtbaren verwendet wird, gibt seinen ersten Wert aus.',
  'createAsyncState.returnsDesc':
    'Eine Funktion, die einen beobachtbaren Strom in einen asynchronen Zustand verwandelt.',
  'createAsyncState.stateStatus':
    'Feinabgestellter Statusverfolgung: "idle" | "loading" | "reloading" | "resolved" | "error".',
  'createAsyncState.stateIsLoading':
    'Gibt an, ob ein Ladevorgang läuft (true, wenn status "loading" oder "reloading" ist).',
  'createAsyncState.stateError': 'Fehlerdetails, wenn die asynchrone Operation fehlgeschlagen ist, oder null.',
  'createAsyncState.stateData': 'Vom Beobachtbaren emittierte Daten, oder Null.',
  'resourceAsync.paramSourceFn':
    'Eine reaktive Funktion, die einen Observable, Promise oder einen synchronen Wert zurückgibt.',
  'resourceAsync.paramOptions': 'Konfigurationsoptionen für die Ressource.',
  'resourceAsync.propInitialValue': 'Der Anfangswert vor dem ersten Abruf wird abgeschlossen.',
  'resourceAsync.propLazy':
    'Wenn true, startet die Ressource im Zustand "idle" und wartet auf einen Aufruf von reload() oder execute().',
  'resourceAsync.propBehavior':
    'Verhalten bei gleichzeitigen Ausführungen: "switch" bricht die vorherige Ausführung ab; "exhaust" ignoriert neue Ausführungen. Standard: "switch".',
  'resourceAsync.propOnError': 'Fehler-Handler-Callback, der Fallback-Werte liefern kann.',
  'resourceAsync.propThrowOnError':
    'Wenn true, werden Fehler, die kein onError-Ersatzwert behandelt, nach dem Speichern im Fehlersignal weitergegeben.',
  'resourceAsync.propOnSuccess': 'Rückruf aufgerufen, wenn die Operation erfolgreich abgeschlossen ist.',
  'resourceAsync.propOnLoading': 'Callback aufgerufen, wenn die Operation das Laden beginnt.',
  'resourceAsync.returnsDesc':
    'Ein ResourceRef<T, E> Objekt, das Wert, Fehler, Status, isLoading und Mutationsmethoden aufdeckt.',
  'spinner.apiSummary': 'Komponente zur Anzeige von Loaderspinners mit benutzerdefinierbaren Größen und Ausrichtung.',
  'spinner.inputSize': 'Bestimmt die Spinnergröße: "lg" (Standard), "md" oder "sm".',
  'spinner.inputCenter':
    'Zentriert den Spinner als Blockelement. Übergeben Sie false, um die Zentrierung zu deaktivieren.',
  'spinner.inputInline': 'Gibt an, ob der Spinner als Inline-Block-Element angezeigt werden soll.',
  'spinner.inputCustomClass': 'Eine Reihe zusätzlicher CSS-Klassen, die für den Spinner gelten.',
  'callout.apiSummary': 'Ein Callout-Komponente, die auf dem Clarity Design System basiert.',
  'callout.contentProjectionDesc':
    'Bietet einen Standard-<ng-content />-Slot, um benutzerdefinierte HTML-Inhalte, Text, Listen und Komponenten zu rendern.',
  'callout.responsiveTitle': 'Reaktionsverhalten',
  'callout.responsiveDesc':
    'Das dekorative Symbol ist auf Bildschirmen schmaler als 576px versteckt und zeigt automatisch auf breiteren Bildschirmen an.',
  'callout.themingTitle': 'Themen',
  'callout.themingDesc':
    "Inherits Clarity Thema Kontext und respektiert [cds-theme='dark'] für kontrastierende Hintergrund, Grenze und Verknüpfung Stile.",
  'certificate.pemNote':
    'PEM steht für Privacy Enhanced Mail. Es ist ein Dateiformat, das oft verwendet wird, um kryptografische Schlüssel, Zertifikate und andere sichere Daten zu speichern. PEM-Dateien haben in der Regel Erweiterungen wie .pem, .crt, .cer und .key.',
  'certificate.apiSummary': 'Komponente zum Anzeigen von Zertifikatsinformationen in einem Clarity Signpost.',
  'certificate.clickIcon': 'Klicken Sie auf das Zertifikat-Symbol unten, um die Zertifikat-Details zu sehen:',
  'certificate.clickCert': 'Klicken Sie auf das Zertifikat-Symbol:',
  'certificate.inputPem': 'Der mit PEM formatierte Zertifikatsstring zum Prüfen.',
  'certificate.inputPemEncoded': 'Ob der mitgelieferte PEM String base64-codiert ist.',
  'certificate.inputPosition': 'Position des Wegweisers relativ zum Triggersymbol.',
  'certificate.inputShowIcon': 'Ein boolescher Wert, um die Sichtbarkeit des Zertifikatsstatussymbols zu verwalten.',
  'isPromise.overview':
    'Die Hilfsfunktion <code>isPromise</code> ist ein TypeScript-Type-Guard. Sie prüft, ob ein beliebiger Wert eine <code>Promise</code> oder <code>PromiseLike</code> ist, also ein Objekt oder eine Funktion mit einer aufrufbaren <code>then</code>-Methode. Sie ermöglicht sichere Prüfungen zur Laufzeit und eine Eingrenzung des Typs, ohne bei null oder primitiven Werten Fehler auszulösen.',
  'isPromise.callout':
    'Nützlich in asynchronen Ressourcenladern, benutzerdefinierten Operatoren und flexiblem Service APIs, die entweder sofortige statische Werte oder asynchrone Versprechen akzeptieren.',
  'isPromise.example1Title': 'Beispiel 1: Interactive Value Evaluation Matrix',
  'isPromise.example1Desc':
    'Beobachten Sie die Runtime-Typprüfung über gängige JavaScript-Datentypen und anschliessende Objekte:',
  'isPromise.thDescription': 'Warenbezeichnung',
  'isPromise.thExpression': 'Bewerteter Ausdruck',
  'isPromise.thResult': 'isPromise() Ergebnis',
  'isPromise.example2Title': 'Beispiel 2: Muster für sichere Typeingrenzung',
  'isPromise.example2Desc':
    'In TypeScript verengt die Prüfung mit <code>if (isPromise(val))</code> den Typ automatisch innerhalb des Blocks:',
  'isPromise.apiSummary': 'TypeScript-Type-Guard-Funktion, die PromiseLike-Kontrakte prüft.',
  'isPromise.paramObj': 'Der zu prüfende Wert.',
  'isPromise.returnsDesc':
    'true, wenn die Eingabe nicht null ist, ein Objekt oder eine Funktion ist und eine dann abrufbare Methode implementiert; andernfalls false.',
  'isEmpty.overview':
    'Der <code>isEmpty</code>-Utility-Funktion prüft, ob ein String, Objekt oder Array leer ist. Sie gibt <code>true</code> für leere Werte und <code>false</code> für nicht-leere Werte zurück.',
  'isEmpty.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'isEmpty.example1Desc': 'Prüfen Sie, ob verschiedene Wertearten leer sind:',
  'isEmpty.example2Title': 'Beispiel 2: Fälle von häufigem Gebrauch',
  'isEmpty.example2Desc': 'Verwenden Sie <code>isEmpty</code> in bedingter Logik:',
  'isEmpty.apiSummary': 'Prüft, ob ein String, Objekt oder Array leer ist.',
  'isEmpty.paramValue': 'Der zu prüfende Wert kann ein String, ein Objekt, ein Array oder ein anderer Wert sein.',
  'isEmpty.returnsDesc':
    'wahr, wenn der Wert leer ist (leerer String, leeres Objekt, leeres Array, null oder undefiniert), andernfalls false.',
  'isEqual.overview':
    'Die <code>isEqual</code>-Utility-Funktion durchführt eine tiefe Gleichheitsschau zwischen zwei Werten. Sie vergleicht primitive Werte, Arrays und Objekte rekursiv, um zu bestimmen, ob sie strukturell gleich sind, unabhängig von der Referenzgleichheit.',
  'isEqual.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'isEqual.example1Desc': 'Vergleichen Sie verschiedene Arten von Werten für tiefe Gleichheit:',
  'isEqual.example2Title': 'Beispiel 2: Deep Object Vergleich',
  'isEqual.example2Desc': 'Vergleichen Sie verschachtelte Objekte und Arrays:',
  'isEqual.apiSummary': 'Durchführt eine tiefe Gleichheitsschau zwischen zwei Werten.',
  'isEqual.paramValue1': 'Der erste zu vergleichende Wert.',
  'isEqual.paramValue2': 'Der zweite zu vergleichende Wert.',
  'isEqual.returnsDesc':
    'wahr, wenn die Werte tief gleich sind, andernfalls falsch. Führt rekursiven Vergleich für Objekte und Arrays aus.',
  'differenceInDays.overview':
    'Die <code>differenceInDays</code>-Utility-Funktion berechnet die Anzahl der ganzen Tage zwischen zwei Datums. Sie vereinfacht Datumsberechnungen in JavaScript, indem sie flexible Eingabetypen akzeptiert. Der erste Parameter stellt das Referenzdatum dar, von dem die Differenz gemessen wird, und der zweite Parameter bezeichnet das Datum, das gegenüber dem Referenzdatum verglichen wird. Beide Parameter akzeptieren <code>Date</code>-Objekte, Zahlen, die seit dem Unix-Timestamp in Millisekunden darstellen, oder Strings, die durch den <code>Date</code>-Konstruktor parsierbar sind.',
  'differenceInDays.example1Title': 'Beispiel 1: Tage zwischen den Daten berechnen',
  'differenceInDays.example1Desc':
    'Berechnen Sie die Anzahl der ganzen Tage zwischen zwei Daten mit verschiedenen Eingabetypen:',
  'differenceInDays.example2Title': 'Beispiel 2: Tage von heute berechnen',
  'differenceInDays.example2Desc': 'Berechnen Sie die Anzahl der Tage von heute bis zu einem bestimmten Datum:',
  'differenceInDays.apiSummary': 'Berechnet die Anzahl der ganzen Tage zwischen zwei Datums.',
  'differenceInDays.paramDateLeft':
    'Das Referenzdatum. Kann ein Datumsobjekt, ein Zeitstempel (Millisekunden) oder ein parseabler Datumsstring sein.',
  'differenceInDays.paramDateRight':
    'Das Datum zum Vergleich mit dem Referenzdatum. Akzeptiert die gleichen Typen wie dateLeft.',
  'differenceInDays.returnsDesc':
    'Die Anzahl der ganzen Tage zwischen den beiden Daten. Gibt eine positive Zahl zurück, wenn dateLeft später als dateRight ist, und negativ, wenn dateLeft früher ist.',
  'pickBy.overview':
    'Die <code>pickBy</code>- und <code>omitBy</code>-Utility-Funktionen ermöglichen es Ihnen, neue Objekte zu erstellen, indem Sie Eigenschaften auswählen oder ausschließen, basierend auf ein Predicate-Funktion. <code>pickBy</code> erstellt ein Objekt, das Eigenschaften besteht, die eine gegebene Bedingung erfüllen, während <code>omitBy</code> das Gegenteil ist und ein Objekt erstellt, das Eigenschaften besteht, die die Bedingung nicht erfüllen.',
  'pickBy.example1Title': 'Beispiel 1: pickBy',
  'pickBy.example1Desc':
    'Erstellen Sie ein Objekt, das aus Objekteigenschaften besteht, die eine bestimmte Bedingung erfüllen:',
  'pickBy.example2Title': 'Beispiel 2: omitBy',
  'pickBy.example2Desc':
    '<code>omitBy</code> ist das Gegenteil von <code>pickBy</code> und erzeugt ein Objekt, das aus Eigenschaften besteht, die die angegebene Bedingung nicht erfüllen.',
  'pickBy.apiSummary':
    'Erstellt ein Objekt, das Eigenschaften des Objekts besteht, die eine gegebene Bedingung erfüllen.',
  'pickBy.paramObject': 'Das Quellobjekt, aus dem Eigenschaften ausgewählt werden sollen.',
  'pickBy.paramPredicate':
    'Eine Funktion, die bestimmt, welche Eigenschaften einzuschließen sind. Gibt true to include zurück, false to exclude.',
  'pickBy.returnsDesc': 'Ein neues Objekt, das nur die Eigenschaften enthält, die das Prädikat erfüllen.',
  'omitBy.apiSummary':
    'Erstellt ein Objekt, das Eigenschaften des Objekts besteht, die eine gegebene Bedingung nicht erfüllen.',
  'omitBy.paramObject': 'Das Quellobjekt, von dem Eigenschaften weggelassen werden sollen.',
  'omitBy.paramPredicate':
    'Eine Funktion, die bestimmt, welche Eigenschaften wegzulassen sind. Gibt true zu weglassen zurück, false zu behalten.',
  'omitBy.returnsDesc': 'Ein neues Objekt, das nur die Eigenschaften enthält, die das Prädikat nicht erfüllen.',
  'url.title': 'URL Versorgungsbetriebe',
  'url.overview':
    'ngx-lift bietet mehrere Utility-Funktionen für die Arbeit mit URLs: <code>isIP</code> und <code>isFQDN</code> für die Prüfung von Hostnamentypen, <code>isURL</code> für die Validierung von URLs und <code>isHttps</code> für die Prüfung von HTTPS-Protokollen. Diese Utilitäten sind nützlich für URL-Validierung, Sicherheitsüberprüfungen und bedingte Logik basierend auf URL-Eigenschaften.',
  'url.example1': 'Beispiel 1: Hostname-Typ überprüfen (isIP & isFQDN)',
  'url.example1Desc':
    'Prüfen Sie, ob ein URL-Hostname eine IP-Adresse oder ein vollständig qualifizierter Domainname (FQDN) ist:',
  'url.example1Callout':
    'Sie können <code>URL</code> Konstruktor verwenden, um den Hostnamen zu erhalten, aber denken Sie daran, try-catch für die Fehlerbehandlung zu verwenden.',
  'url.example2': 'Beispiel 2: Validierung von URLs (isURL & isHttps)',
  'url.example2Desc':
    '<code>isURL</code> wird verwendet, um zu überprüfen, ob ein URL gültig ist. <code>isHttps</code> wird verwendet, um zu überprüfen, ob das URL mit https beginnt.',
  'url.example2Callout': 'Wir bieten auch <code>isHttps</code> Rohr für die Verwendung in Vorlagen.',
  'url.isIPSummary': 'Prüft, ob ein Hostname eine IP-Adresse ist.',
  'url.isFQDNSummary': 'Prüft, ob ein Hostname ein vollständig qualifizierter Domainname (FQDN) ist.',
  'url.isURLSummary': 'Prüft, ob ein String ein gültiger URL ist.',
  'url.isHttpsSummary': 'Prüft, ob ein URL-String das HTTPS-Protokoll verwendet.',
  'urlValidator.title': 'urlValidator & httpsValidator',
  'urlValidator.firstTask':
    'Geben Sie https://example.com und dann eine ungültige Adresse ein. Verlassen Sie das Feld und korrigieren Sie die Adresse. Leere Werte sind ungültig; das nächste Beispiel beschränkt das Protokoll.',
  'urlValidator.overview':
    'Die <code>urlValidator</code>- und <code>httpsValidator</code>-Funktionen sind Angular-Validierer, die überprüfen, ob ein gegebenes String-Objekt bestimmte URL-Muster erfüllt. Der <code>urlValidator</code> validiert URLs, die mit http oder https beginnen, während der <code>httpsValidator</code> nur HTTPS URLs validiert.',
  'urlValidator.example1': 'Beispiel 1: URL-Validator',
  'urlValidator.example1Desc': 'Bestätigen Sie URLs, die mit http oder https beginnen:',
  'urlValidator.example2': 'Beispiel 2: HTTPS-Validator',
  'urlValidator.example2Desc': 'Nur bestätigen HTTPS URLs:',
  'urlValidator.example3': 'Beispiel 3: Vollständiges Formular Beispiel',
  'urlValidator.example3Desc': 'Vollständiges Beispiel mit beiden Validatoren in reaktiver Form:',
  'urlValidator.urlLabel': 'URL',
  'urlValidator.urlHelper': 'Ein gültiges URL bereitstellen',
  'urlValidator.urlError': 'Bitte geben Sie ein gültiges URL ein (beginnend mit https oder http)',
  'urlValidator.httpsLabel': 'HTTPS-nur URL',
  'urlValidator.httpsHelper': 'Bereitstellung eines https URL',
  'urlValidator.httpsError': 'Bitte geben Sie einen https URL ein',
  'urlValidator.summary':
    'Angular-Validator, der überprüft, ob ein String ein gültiger URL ist, beginnend mit http oder https.',
  'urlValidator.httpsSummary': 'Angular-Validator, der überprüft, ob ein String ein gültiger HTTPS URL ist.',
  'urlValidator.returns':
    'Eine Validator-Funktion, die {invalidUrl: true} zurückgibt, wenn das URL ungültig ist, oder null wenn es gültig ist.',
  'urlValidator.httpsReturns':
    'Eine Validator-Funktion, die {invalidUrl: true} zurückgibt, wenn das URL nicht HTTPS ist, oder null, wenn es gültig ist.',
  'startWithTap.overview':
    'Die <code>startWithTap</code>-Operator führt einen synchronen Callback vor jeder Subscription zu einer Quelle Observable aus. Im Gegensatz zu eagere Tap-Operationen oder Pipeline-Initialisierungscode wird der Pipeline-Konstruktion der Callback nicht ausgeführt, bis eine Subscription erfolgt. Jede Callback-Ausnahme wird in den Observable-Error-Channel eingefügt.',
  'startWithTap.callout':
    'Ideal für das Auslösen von Initialisierungs-Nebeneffekten, das Setzen von Ladeanzeigen, das Zurücksetzen von vorherigen Fehlern oder das Aufzeichnen von Anfrage-Versandzeitenstempeln sofort, wenn ein Observable-Stream abonniert wird.',
  'startWithTap.example1Title': 'Beispiel 1: Interactive Request Versand mit Ladeanzeige',
  'startWithTap.example1Desc':
    'Klicken Sie auf "Trigger Request", um eine simulierte 900ms verzögert Observable zu abonnieren. <code>startWithTap</code> läuft synchron zum Zeitpunkt des Abonnements, um den Ladespinner einzuschalten:',
  'startWithTap.btnTrigger': 'Aufforderung zum Auslösen',
  'startWithTap.btnClearLog': 'Protokoll löschen',
  'startWithTap.fetchingData': 'Daten holen...',
  'startWithTap.loadedPayload': 'Beladene Nutzlast',
  'startWithTap.example2Title': 'Beispiel 2: Deferred Pipeline Execution',
  'startWithTap.example2Desc':
    'Der Callback wird auf Abonnementzeit verschoben, d.h. wiederverwendbare Streams oder geteilte Pipelines können im Voraus definiert werden, ohne dass Nebenwirkungen vorzeitig ausgeführt werden:',
  'startWithTap.apiSummary': 'RxJS MonoTypeOperatorFunction einen Callback beim Abonnieren ausführen.',
  'startWithTap.paramCallback': 'Funktion synchron ausgeführt, bevor die Quelle Observable emittiert.',
  'startWithTap.returnsDesc':
    'Eine RxJS Operator-Funktion, die den Callback beim Abonnement ausführt und die Quelle Observable unverändert zurückgibt.',
  'switchMapWithAsyncState.overview':
    'Der <code>switchMapWithAsyncState</code>-Operator kombiniert die Funktionen von <code>switchMap</code> und <code>createAsyncState</code> in einen einzigen Operator. Er ist für Szenarien konzipiert, in denen ein API-Antrag aufgrund von Benutzeraktionen (wie Knopfdrücken) ausgelöst und schmackhaft zwischen Strömen übergegangen werden soll. Durch die Erstellung eines <code>AsyncState</code>-Strukturs, um den API-Response zu kapsulieren, bietet dieser Operator eine nahtlose und effiziente Methode zur Verwaltung asynchroner Operationen.',
  'switchMapWithAsyncState.example1Title': 'Beispiel 1: Filtern von Nutzern nach Geschlecht',
  'switchMapWithAsyncState.example1Desc':
    'Die Auswahl eines anderen Geschlechtes wird die Benutzerliste entsprechend bevölkern:',
  'switchMapWithAsyncState.example2Title': 'Beispiel 2: Form der Einreichung mit Ladezustand',
  'switchMapWithAsyncState.example2Desc':
    'Senden Sie das Formular mit <code>switchMapWithAsyncState</code> und <code>toSignal</code>. Die Einreichung wird immer einen Fehler aussenden, weil das API entworfen wurde, um einen Fehler zu simulieren.',
  'switchMapWithAsyncState.apiSummary':
    'Kombiniert switchMap und createAsyncState, um einen Observable-Stream in AsyncState umzuwandeln, während zu einem neuen inneren Observable wechseln wird.',
  'switchMapWithAsyncState.paramProject':
    'Eine Funktion, die jeden Wert aus der Quelle empfängt und einen Observable, Promise oder andere ObservableInput zurückgibt.',
  'switchMapWithAsyncState.returnsDesc':
    'Ein beobachtbares Objekt, das AsyncState<R>-Objekte ausstrahlt und automatisch Lade-, Fehler- und Datenzustände bearbeitet.',
  'combineLatestEager.overview':
    'Der RxJS-Operator <code>combineLatest</code> erfordert, dass alle Quellen mindestens einmal ausgestrahlt werden, was ein Problem darstellt, wenn <code>Subject</code>-Quellen verwendet werden, die nicht zu Beginn ausstrahlen. <code>combineLatestEager</code> erweitert <code>combineLatest</code>, indem sie automatisch für jeden <code>Subject</code> in den Quellen <code>startWith(null)</code> hinzufügen, wodurch der kombinierte Observable korrekt initialisiert wird. Sie können auch den zweiten Parameter auf <code>true</code> setzen, um für alle Quellobservablen <code>startWith(null)</code> hinzuzufügen, was nützlich ist, wenn mit vielen Observablen gearbeitet wird, bei denen zu Beginn keine Ausstrahlung gewährleistet ist.',
  'combineLatestEager.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'combineLatestEager.example1Desc':
    'Kombinieren Sie Observables einschließlich Themen, die zunächst nicht emittieren dürfen:',
  'combineLatestEager.example2Title': 'Beispiel 2: Vollständiges Beispiel mit Vorlage',
  'combineLatestEager.example2Desc':
    'Vollständiges Beispiel zur Verwendung von combineLatestEager mit async-Pipe in Vorlagen:',
  'combineLatestEager.apiSummary':
    'Kombiniert mehrere Observablen mit frühem Ausstrahlung, wodurch Quellen, die keine Anfangsausstrahlung haben, automatisch behandelt werden.',
  'combineLatestEager.paramSources': 'Ein Array- oder Wörterbuchobjekt von Observables zum Kombinieren.',
  'combineLatestEager.paramStartWithAll':
    '(Optional) Wenn wahr, fügt startWith(null) für alle Quellen, nicht nur Subjects, an. Defaults to false.',
  'combineLatestEager.returnsDesc':
    'Ein Beobachtbares, das ein Array oder Objekt ausgibt, das die neuesten Werte aus allen Quellen enthält.',
  'distinctOnChange.overview':
    'Der <code>distinctOnChange</code>-Operator verbessert RxJS Observables, indem er nicht nur doppelte Ausstrahlungen (wie <code>distinctUntilChanged</code>) verhindert, sondern auch eine Callback-Funktion ausführt, wenn ein Wert sich ändert. Dies ist nützlich für Szenarien, in denen bei einem Wertwechsel nach der ersten Ausstrahlung Nebenwirkungen ausgeführt werden sollen, wie z. B. die Anzeige einer Toast-Nachricht.',
  'distinctOnChange.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'distinctOnChange.example1Desc': 'Führen Sie einen Rückruf aus, wenn verschiedene Werte gefunden werden:',
  'distinctOnChange.example2Title': 'Beispiel 2: Mit benutzerdefiniertem Vergleich',
  'distinctOnChange.example2Desc':
    'Verwenden Sie eine benutzerdefinierte Vergleichsfunktion, um Gleichheit zu bestimmen:',
  'distinctOnChange.apiSummary':
    'Gibt ein Observable zurück, das kontinuierliche verschiedene Werte aus und führt eine Callback-Funktion aus, wenn der Wert sich ändert.',
  'distinctOnChange.paramCallback':
    'Funktion zum Ausführen, wenn sich der Wert ändert. Empfangt die vorherigen und aktuellen Werte.',
  'distinctOnChange.paramComparator':
    '(Optional) Funktion, um zu bestimmen, ob zwei Werte als gleich angesehen werden.',
  'distinctOnChange.returnsDesc':
    'Ein Beobachtbarer, der unterschiedliche Werte aussendet und den Callback bei Änderungen ausführt.',
  'logger.overview':
    'Der <code>logger</code>-Operator ist eine Hilfsfunktion für RxJS-observablen, die das Ausstrahlen von Werten mit verschiedenen Konsole-Funktionen vereinfacht. Dieser Operator ist für die Debugging und Überwachung des Verhaltens von Observablen während der Entwicklung nützlich.',
  'logger.example1Title': 'Beispiel 1: Grundprotokollierung',
  'logger.example1Desc': 'Mit console.log emittierte Protokollwerte:',
  'logger.example2Title': 'Beispiel 2: Tabellenprotokollierung',
  'logger.example2Desc': 'Log emittierte Werte mit console.table für eine bessere Visualisierung:',
  'logger.example3Title': 'Beispiel 3: Andere Konsolenmethoden',
  'logger.example3Desc': 'Verwenden Sie andere Konsolen-Methoden wie Warnung, Fehler oder Info:',
  'logger.apiSummary':
    'Ein Debug-Operator, der Ausstrahlungen in die Konsole loggt, wobei verschiedene Konsole-Methode verwendet werden.',
  'logger.paramMethod': 'Optional: Konsolenmethode: "log" | "table" | "dir" | "count" | "debug". Standard: "log".',
  'logger.returnsDesc': 'Ein Beobachtbarer, der alle Werte durchläuft, während er sie an die Konsole protokolliert.',
  'kubernetesPagination.overview':
    'Der <code>aggregatePaginatedKubernetesResources</code>-Operator und der <code>fetchPaginatedKubernetesResources</code>-Funktion automatisieren die Client-seitige Pagination für Kubernetes REST APIs. Sie inspizieren den <code>metadata.continue</code>-Token auf eingehenden Responses, bitten rekursiv nachfolgende Seiten an, bis alle Seiten abgerufen wurden, normieren fehlende oder null-Elemente sicher, und fügen alle Ressourcen in ein einziges einheitliches <code>KubernetesList&lt;T&gt;</code> zusammen.',
  'kubernetesPagination.callout':
    'Kubernetes APIs geben paginierte Sammlungen mit einem <code>continue</code>-Token in der Antwortmetadaten zurück, wenn die Gesamtanzahl von Aufzeichnungen die geforderte <code>limit</code> überschreitet. Dieser Operator behandelt den gesamten Multi-Anfrage-Zyklus nahtlos hinter einem einzigen Observable-Stream.',
  'kubernetesPagination.example1Title': 'Beispiel 1: Interactive Kubernetes Paginated Traversal',
  'kubernetesPagination.example1Desc':
    'Klicken Sie auf "Fetch Paginated Pods", um automatisiertes Mehrseiten-Hotting über drei Mock Kubernetes API Seiten auszulösen:',
  'kubernetesPagination.btnFetchPods': 'Besorgen Sie heidnische Pods',
  'kubernetesPagination.fetchingPages': 'Seiten laden (weiter Token)...',
  'kubernetesPagination.pagesFetched': 'Seiten, die rekursiv abgerufen werden:',
  'kubernetesPagination.aggregationComplete': 'Gesamtsumme',
  'kubernetesPagination.totalResources': 'Gesamtmittel:',
  'kubernetesPagination.thPodName': 'Name des Pods',
  'kubernetesPagination.thNamespace': 'Namespace',
  'kubernetesPagination.thStatus': 'Status',
  'kubernetesPagination.thPodIp': 'Pod IP',
  'kubernetesPagination.example2Title': 'Beispiel 2: Selbstbeschaffene Fetch-Funktion',
  'kubernetesPagination.example2Desc':
    'Verwenden Sie <code>fetchPaginatedKubernetesResources</code>, wenn Sie in einem einzigen Funktionsaufruf initiieren und pagieren möchten, ohne das initiale Observable manuell zu bauen:',
  'kubernetesPagination.aggregateSummary':
    'RxJS-Operator, der eine anfängliche Kubernetes-Listenantwort Observable in eine aggregierte Liste umwandelt, die Elemente von allen Seiten enthält.',
  'kubernetesPagination.fetchSummary':
    'Convenience-Funktion, die Kubernetes-Ressourcen in einem einzigen Aufruf initiiert und paginiert.',
  'kubernetesPagination.paramHttp': 'Angular HttpClient verwendet für die Anforderung von nachfolgenden Seiten.',
  'kubernetesPagination.paramEndpoint': 'REST URL der Kubernetes Ressource.',
  'kubernetesPagination.paramInitialParams': 'Abfrageparameter (z.B. Limit).',
  'k8sRetryBackoff.configSummary': 'Optionale Konfiguration, die von Operator und Interzeptor-Factory geteilt wird.',
  'k8sRetryBackoff.paramMaxAttempts':
    'Gesamtzahl der Versuche inklusive der Erstanfrage. Auf 1 setzen, um Wiederholungen zu deaktivieren.',
  'k8sRetryBackoff.errorShape':
    'Empfängt HttpErrorResponse oder ein Objekt, das als <code>{ status, headers?, error? }</code> geformt ist, einschließlich eines JSON-Strings in <code>error</code>. Native fetch lehnt nicht auf HTTP 429: Prüfen Sie den Response und passen Sie seinen Status, Header und geparseden Körper an. Axios zeigt diese unter <code>error.response</code> an; passen Sie sie vor dem Aufruf des Hilfsfunktionen an. Die Hilfsfunktion berechnet nur eine Verzögerung.',
  'k8sRetryBackoffInterceptor.overrideRules':
    'null verwendet die Standardeinstellungen des Interceptors; false deaktiviert Wiederholungsversuche. Einstellungen im Anfragekontext werden mit den globalen Einstellungen oder den Standardeinstellungen der Factory zusammengeführt. GET/HEAD/OPTIONS/PUT/DELETE sind standardmäßig zulässig; POST/PATCH erfordern eine explizite Anpassung von retryMethods und einen idempotenten Endpunkt.',
  'k8sRetryBackoffInterceptor.overrideSimulation':
    'Testen Sie einen Probe, der beim ersten 429 sofort fehlschlägt, oder ein Workload-Lesen, das nach zwei 429-Fehlern erfolgreich ist. Der angepasste Lesevorgang verwendet maxAttempts: 10 und 200 ms Fallback; dies erlaubt maximal neun Wiederholungen.',
  'k8sRetryBackoffInterceptor.btnWorkloads': 'Workload-Lesen testen (10 Versuche)',
  'k8sRetryBackoffInterceptor.btnProbe': 'Schnellen Probe testen (Opt-out)',
  'k8sRetryBackoff.firstTask':
    'Aktualisieren sendet ein simuliertes GET. Zuerst kommt HTTP 429 mit Retry-After: 1; nach mindestens einer Sekunde folgt HTTP 200. Die Ausgabe zeigt Status und Versuche. Danach folgen Einrichtung und weitere Szenarien.',
  'k8sRetryBackoff.overview':
    'Der <code>retryOnK8sBackoff</code> RxJS-Operator implementiert automatisierte Wiederholungen mit Rückverzögerung für Kubernetes-apiserver HTTP 429 (<code>TooManyRequests</code>)-Antworten (z. B. wenn der apiserver Watch-Cache bootstrapt mit „Speicher ist (erneut) initialisierend“). Nur HTTP 429 löst eine Wiederholung aus; alle anderen Fehler (4xx, 5xx, Netzwerkfehler) werden unverändert an den Abonnenten weitergegeben.',
  'k8sRetryBackoff.callout':
    '<strong>Operator und Interceptor:</strong> Der Operator steuert bestimmte Observable-Pipelines. Der Interceptor wiederholt Anfragen bei HTTP 429 für zulässige HttpClient-Methoden; Schreibvorgänge erfordern nachgewiesene Idempotenz.',
  'k8sRetryBackoff.diffTitle': 'Architekturvergleich: Operator vs. Interzeptor',
  'k8sRetryBackoff.diffDesc':
    'Beide Werkzeuge teilen dieselbe Logik zur Verzögerungsberechnung, erfüllen jedoch komplementäre Aufgaben:',
  'k8sRetryBackoff.diffColFeature': 'Merkmal',
  'k8sRetryBackoff.diffColOperator': 'retryOnK8sBackoff (Operator)',
  'k8sRetryBackoff.diffColInterceptor': 'k8sRetryBackoffInterceptor (Interzeptor)',
  'k8sRetryBackoff.diffScope': 'Geltungsbereich',
  'k8sRetryBackoff.diffScopeOp':
    'Lokal: Selektiv auf bestimmte Observables angewendet via <code>.pipe(retryOnK8sBackoff(...))</code>.',
  'k8sRetryBackoff.diffScopeInt': 'Global: Automatisch auf allen Angular HttpClient-Anfragen',
  'k8sRetryBackoff.diffUseCases': 'Ziel-Anwendungsfälle',
  'k8sRetryBackoff.diffUseCasesOp': 'Polling-Streams, Hintergrund-Worker oder Observables außerhalb von HttpClient.',
  'k8sRetryBackoff.diffUseCasesInt':
    'Standard Kubernetes microservice/SPA-Integrationen, die globale Widerstandsfähigkeit erfordern',
  'k8sRetryBackoff.diffConfig': 'Konfiguration & Opt-Out',
  'k8sRetryBackoff.diffConfigOp':
    'Direkt an Operator übergeben: <code>retryOnK8sBackoff({ maxAttempts, fallbackDelayMs })</code>',
  'k8sRetryBackoff.diffConfigInt':
    'Global in <code>app.config.ts</code> oder per Anfrage über <code>HttpContextToken</code>',
  'k8sRetryBackoff.example1Title': 'Beispiel 1: Interaktiver Simulator und Pipeline-Nutzung',
  'k8sRetryBackoff.example1Desc':
    'Simulieren Sie verschiedene Kubernetes-API-Antworten und beobachten Sie die Wiederholungsverzögerung von retryOnK8sBackoff, gefolgt vom passenden Code-Snippet:',
  'k8sRetryBackoff.selectScenario': 'Antwortszenario auswählen:',
  'k8sRetryBackoff.scenarioHeader': '429 (Retry-After: 1 Header)',
  'k8sRetryBackoff.scenarioBody': '429 (details.retryAfterSeconds: 1.5 JSON-Body)',
  'k8sRetryBackoff.scenarioFallback': '429 (Kein Header, 1s Fallback-Verzögerung)',
  'k8sRetryBackoff.scenarioNon429': '500 Internal Server Error (Nicht wiederholbar, sofortiger Fehler)',
  'k8sRetryBackoff.scenarioExhausted': '5x aufeinanderfolgende 429er (Maximale Versuche erschöpft)',
  'k8sRetryBackoff.btnSimulate': 'Anfrage simulieren & wiederholen',
  'k8sRetryBackoff.logTitle': 'Ausführungsprotokoll:',
  'k8sRetryBackoff.btnClearLogs': 'Protokolle leeren',
  'k8sRetryBackoff.example2Title': 'Beispiel 2: Eigenständige Verzögerungs-Hilfsfunktion (getK8sRetryDelayMs)',
  'k8sRetryBackoff.example2Desc':
    'Nutzen Sie getK8sRetryDelayMs direkt, um Wartezeiten in benutzerdefinierten Wiederholungsschleifen oder Promises zu extrahieren:',
  'k8sRetryBackoff.sampleErrorLabel': 'Beispielhafte Fehlerantwort:',
  'k8sRetryBackoff.helperHeader': '429 (Retry-After: 3s)',
  'k8sRetryBackoff.helperBody': '429 (retryAfterSeconds: 2s)',
  'k8sRetryBackoff.helperFallback': '429 (Kein Hinweis, 1s Fallback)',
  'k8sRetryBackoff.helperNon429': '500 (Nicht-429-Fehler)',
  'k8sRetryBackoff.btnExtractDelay': 'Verzögerung extrahieren (getK8sRetryDelayMs)',
  'k8sRetryBackoff.retryableError': 'Wiederholbares Kubernetes-429-Backoff',
  'k8sRetryBackoff.nonRetryableError': 'Nicht wiederholbarer Fehler',
  'k8sRetryBackoff.apiSummary':
    'RxJS-Operator, der Kubernetes 429-Antworten mit Serverprovidierten Verzögerungen oder Fallback-Rückverzögerung wiederholt.',
  'k8sRetryBackoff.paramConfig': 'Optionale Konfiguration für maximale Versuche und Fallback-Verzögerung.',
  'k8sRetryBackoff.delaySummary':
    'Helper-Funktion, die die Wiederholungsverzögerung in Millisekunden aus einer Kubernetes 429-Fehlerantwort extrahiert oder null zurückgibt, wenn sie nicht retryfähig ist.',
  'k8sRetryBackoff.paramError': 'Zu prüfender Fehler (HttpErrorResponse oder Objekt mit status/headers/error).',
  'k8sRetryBackoff.paramFallbackDelay':
    'Fallback-Verzögerung in Millisekunden, falls die Antwort keinen Hinweis enthält.',
  'k8sRetryBackoffInterceptor.overview':
    '<code>k8sRetryBackoffInterceptor</code> wiederholt automatisch Kubernetes 429-Antworten für idempotente Methoden. Es beachtet Retry-After und Details.retryAfterSeconds, mit exponentieller Fallback, Jitter, Wartebudgets und HttpContext-Opt-Out. POST/PATCH erfordern explizite Opt-In.',
  'k8sRetryBackoffInterceptor.callout':
    '<strong>-Globale Schutz mit Anforderungsüberschreitungen:</strong> Registrieren Sie den Interceptor einmal in <code>app.config.ts</code>, um alle Endpunkte zu schützen. Für einzelne Anfragen, die wiederholen oder benutzerdefinierte Grenzen verwenden sollen, setzen Sie den <code>K8S_RETRY_BACKOFF_CONFIG</code>-Kontext-Token auf die <code>HttpClient</code>-Anfrage. Für lokale Pipeline-Steuerung anstelle, siehe den <code>retryOnK8sBackoff</code>-Operator.',
  'k8sRetryBackoffInterceptor.example1Title': 'Beispiel 1: Globale Interzeptor-Registrierung & interaktiver Simulator',
  'k8sRetryBackoffInterceptor.example1Desc':
    'Registrieren Sie den Interceptor global in app.config.ts, um zulässige idempotente HttpClient-Anfragen bei HTTP 429 zu wiederholen.',
  'k8sRetryBackoffInterceptor.selectMode': 'Interzeptor-Kontextmodus:',
  'k8sRetryBackoffInterceptor.modeDefault': 'Standard-Interzeptor (Wiederholt 429 mit 1s Verzögerung, dann 200 OK)',
  'k8sRetryBackoffInterceptor.modeCustom':
    'Benutzerdefinierte HttpContext (maxAttempts: 2, Basis: 400ms, gleicher Jitter)',
  'k8sRetryBackoffInterceptor.modeDisabled': 'Über HttpContext deaktiviert (K8S_RETRY_BACKOFF_CONFIG: false)',
  'k8sRetryBackoffInterceptor.btnSend': 'Abgefangene Anfrage senden',
  'k8sRetryBackoffInterceptor.example2Title': 'Beispiel 2: Anfrage-spezifische Anpassung & Opt-Out via HttpContext',
  'k8sRetryBackoffInterceptor.example2Desc':
    'Verwenden Sie K8S_RETRY_BACKOFF_CONFIG in HttpContext, um Limits anzupassen oder Wiederholungen für schnelle Liveness-Checks zu deaktivieren:',
  'k8sRetryBackoffInterceptor.apiSummary':
    'Ein funktionaler HTTP-Intercepteur, der die Wiederholung bei Rückverschiebung auf Kubernetes-HTTP-429-Reaktionen anwendet.',
  'k8sRetryBackoffInterceptor.factorySummary':
    'Factory-Funktion, die ein HttpInterceptorFn mit angepasster Standard-Backoff-Konfiguration erstellt.',
  'k8sRetryBackoffInterceptor.paramDefaultConfig':
    'Standardkonfiguration für alle Anfragen, sofern nicht via HttpContext überschrieben.',
  'k8sRetryBackoffInterceptor.tokenSummary':
    'HttpContextToken zur Konfiguration oder Deaktivierung der Wiederholung für einzelne Anfragen.',
  'ifValidator.firstTask':
    'Die negative Antwort macht E-Mail und Begründung erforderlich. Füllen Sie beide aus und ändern Sie die Antwort: Pflichtfehler verschwinden, das E-Mail-Format wird weiter geprüft.',
  'ifValidator.overview':
    'ngx-lift bietet Hilfsfunktionen zur Erstellung von bedingten Validierern in Angular-Reaktiven Formularen. Bedingte Validierer ermöglichen es Ihnen, spezifizierte Validiererfunktionen basierend auf einer gegebenen Bedingung anzuwenden. Es werden zwei Hauptfunktionen exportiert: <code>ifValidator</code> für synchronisierte Validierer und <code>ifAsyncValidator</code> für asynchrone Validierer.',
  'ifValidator.example1Title': 'Beispiel 1: Bedingter erforderlicher Validator',
  'ifValidator.example1Desc':
    'Benötigen Sie eine Grundeingabe und eine E-Mail-Eingabe nur, wenn die Option "Sorry" ausgewählt ist. Der erforderliche Validator wird nur dann auf die Texteingabe-Steuerung angewendet, wenn die Option "Sorry" gewählt wird.',
  'ifValidator.question': 'Magst du dieses Werkzeug?',
  'ifValidator.optLike': 'Natürlich.',
  'ifValidator.optUnlike': 'Tut mir leid.',
  'ifValidator.emailHelper': 'Feld nur erforderlich, wenn Sie Sorry wählen',
  'ifValidator.invalidEmail': 'Ungültige E-Mail',
  'ifValidator.reasonLabel': 'Grund, warum Sie nicht mögen',
  'ifValidator.autoRevalidationTitle': 'Automatische Revalidierung:',
  'ifValidator.autoRevalidationDesc':
    'Vorgesehen ist standardmäßig, dass Angular nur die Validierer eines Kontrollene wieder auswertet, wenn der Wert des Kontrollen selbst sich ändert. Paaren Sie dies mit <code>revalidateOnChange([email, reason], choice)</code> oder übergeben Sie einen <code>Signal&lt;boolean&gt;</code> mit <code>revalidateOnChange</code>, um die automatische Wiedervalidierung auszulösen, sobald die Quelle der Bedingung aktualisiert wird!',
  'ifValidator.example2Title': 'Beispiel 2: ifAsyncValidator',
  'ifValidator.example2Desc':
    '<code>ifAsyncValidator</code> hat Ähnlichkeiten mit <code>ifValidator</code>, unterscheidet sich aber dadurch, dass es zwei Parameter akzeptiert: die Bedingung und eine AsyncValidation-Funktion, die speziell für die Handhabung von asynchronen Operationen entwickelt wurde.',
  'ifValidator.apiSummary':
    'Erstellt einen bedingten Validierer, der Validiererfunktionen basierend auf einer Bedingung anwendet.',
  'ifValidator.paramCondition':
    'Funktion, die true zur Anwendung von trueValidatorFn oder false zur Anwendung von falseValidatorFn zurückgibt.',
  'ifValidator.paramTrueValidatorFn': 'Validator function(s) angewendet, wenn Bedingung wahr ist.',
  'ifValidator.paramFalseValidatorFn': '(optional) Validator function(s) angewendet, wenn Bedingung falsch ist.',
  'ifAsyncValidator.apiSummary':
    'Erstellt einen bedingten asynchrone Validierer, der eine asynchrone Validiererfunktion basierend auf einer Bedingung anwendet.',
  'ifAsyncValidator.paramCondition': 'Funktion, die bestimmt, ob der Async-Validator angewendet werden soll.',
  'ifAsyncValidator.paramAsyncValidatorFn':
    'Die Funktion async validator, die ausgeführt wird, wenn Bedingung wahr ist.',
  'intersectionValidator.firstTask':
    'Wählen Sie denselben Namespace in beiden Listen, um den Gruppenfehler zu sehen. Behalten Sie in jeder Liste eine Auswahl und entfernen Sie die Überschneidung.',
  'intersectionValidator.overview':
    'Der <code>intersectionValidator</code> ist ein benutzerdefinierter Angular-Form-Validierer, der sicherstellt, dass zwei Formkontrollen keine überlappenden Werte aufweisen. Zum Beispiel könnten Sie zwei Listen von Elementen haben und sicherstellen, dass sie keine Duplikate enthalten. Wenn die Arrays sich überlappen, haben beide Felder und das Formular das <code>{intersection: true}</code> Fehlermeldung.',
  'intersectionValidator.example1Title': 'Beispiel 1: Nicht überlappende Arrays validieren',
  'intersectionValidator.example1Desc':
    'Stellen Sie sicher, dass sich enthaltene Namespaces und ausgeschlossene Namespaces nicht überlappen. Beide Felder müssen Arrays zurückgeben.',
  'intersectionValidator.includedNamespaces': 'Eingeschlossene Namespaces',
  'intersectionValidator.excludedNamespaces': 'Ausgenommen Namespaces',
  'intersectionValidator.overlapError':
    'Eingeschlossene Namespaces und ausgeschlossene Namespaces können sich nicht überschneiden',
  'intersectionValidator.overlapAlert':
    'Eingeschlossene Namespaces und ausgeschlossene Namespaces haben Überschneidungen',
  'intersectionValidator.returnsDesc':
    "Eine Validator-Funktion, die <code>{intersection: true}</code> zurückgibt, wenn sich die Arrays überlappen, oder <code>null</code> wenn nicht.Sie können diesen Fehler im Formular überprüfen, indem Sie auf <code>form.errors?.['intersection']</code> zugreifen.",
  'intersectionValidator.apiSummary':
    'Validiert, dass zwei array-wertige Formkontrollen keine überlappende Elemente enthalten.',
  'intersectionValidator.paramArray1Key': 'Der Name der ersten Formkontrolle.',
  'intersectionValidator.paramArray2Key': 'Der Name der zweiten Formkontrolle.',
  'uniqueValidator.firstTask':
    'Geben Sie in beide Felder denselben Text ein und verlassen Sie das Feld. Ändern und verlassen Sie es erneut, um den Duplikatfehler zu beheben. Leeren setzt beide Werte zurück.',
  'uniqueValidator.overview':
    'Der <code>uniqueValidator</code> ist ein benutzerdefinierter Angular-Form-Validierer, der auf der Suche nach Eindeutigkeit in mehreren Feldern innerhalb eines <code>FormArray</code> oder <code>FormGroup</code> ist. Er stellt sicher, dass der Wert jedes Kontrollen eindeutig among allen anderen Kontrollen innerhalb des Arrays oder der Gruppe ist.',
  'uniqueValidator.example1Title': 'Beispiel 1: Array von FormControls',
  'uniqueValidator.example1Desc':
    'Wenn Sie eine Reihe von einzelnen FormControls haben und Einzigartigkeit gewährleisten wollen, befestigen Sie <code>UniqueValidator.unique()</code> an das FormArray, das Sie validieren möchten.',
  'uniqueValidator.calloutSameValue':
    'Geben Sie den gleichen Wert in unten Steuerelemente und sehen Sie den Effekt, wenn Unschärfe.',
  'uniqueValidator.controlLabel': 'Kontrolle',
  'uniqueValidator.controlHelper': 'Kontrollwert sollte eindeutig sein',
  'uniqueValidator.duplicated': 'Doppelt',
  'uniqueValidator.example2Title': 'Beispiel 2: Array von FormGroups mit Schlüssel-Wert-Paaren',
  'uniqueValidator.example2Desc':
    'In einem komplexeren Szenario stellen Sie sich vor, dass Sie ein Array von <code>FormGroups</code> haben, die jeweils Schlüssel-Wert-Paare als <code>FormControls</code> enthalten. Sie möchten sicherstellen, dass die Werte der Schlüsselkontrollen (unteren Kontrollen) in allen Gruppen eindeutig sind. Für diesen Fall können Sie einen Kontrollauswahldurchgang als Argument des <code>UniqueValidator.unique(controlSelector)</code> übergeben.',
  'uniqueValidator.keyCallout':
    'Geben Sie den gleichen Wert in den unteren Tastenregler und sehen Sie den Effekt, wenn Unschärfe.',
  'uniqueValidator.keyPlaceholder': 'Schlüsselsteuerung',
  'uniqueValidator.keyHelper': 'Schlüsselkontrolle sollte einzigartig sein',
  'uniqueValidator.valuePlaceholder': 'Wertkontrolle',
  'uniqueValidator.valueHelper': 'Wertkontrolle hat keine Validierung',
  'uniqueValidator.returnsDesc':
    'Eine Validator-Funktion, die <code>{notUnique: true}</code> zurückgibt, wenn Duplikate gefunden werden, oder <code>null</code>, wenn alle Werte eindeutig sind.',
  'uniqueValidator.usageNotes': 'Hinweise zur Verwendung',
  'uniqueValidator.usageNotesDesc':
    'Starten Sie die <code>updateValueAndValidity()</code>-Methode des Steuerelements, wenn die Werte sich ändern.',
  'uniqueValidator.apiSummary': 'Validiert Eindeutigkeit über FormArray-Kontrollen oder Array-Werte.',
  'uniqueValidator.paramKey':
    '(Optional) Property key to check uniqueness for object items. Wenn weggelassen, überprüft primitive Gleichheit.',
  'dateRangeValidator.firstTask':
    'Wählen Sie ein Datum zwischen morgen und in fünf Tagen, einschließlich beider Grenzen. Frühere, spätere und leere Pflichtwerte sind ungültig.',
  'dateRangeValidator.boundaryNote':
    'Leere Werte sind ohne Validators.required gültig. Beide Grenzen sind optional. minInclusive und maxInclusive sind standardmäßig false; true erlaubt Gleichheit. Ungültige Werte ergeben invalidDate. Ungültige Grenzen lösen beim Erstellen TypeError aus, vertauschte Grenzen RangeError.',
  'dateRangeValidator.calendarDayNote':
    "Verwenden Sie YYYY-MM-DD für Kalendertage und minDate/maxDate. '2026-01-15' bezeichnet den lokalen 15. Januar. new Date('2026-01-15') erzeugt dagegen UTC-Mitternacht, in New York den 14. Januar um 19:00 Uhr. Übergeben Sie reine Datumszeichenfolgen direkt.",
  'urlValidator.presenceNote':
    'urlValidator und httpsValidator akzeptieren null, undefined und die leere Zeichenfolge für optionale Felder. Eine leere Zeichenfolge ist dadurch keine URL. Ergänzen Sie Validators.required, um leere Eingaben abzulehnen. Reine Leerzeichen ergeben weiterhin invalidUrl.',
  'dateRangeValidator.overview':
    'Der <code>dateRangeValidator</code> ist ein benutzerdefinierter Validierer, der prüft, ob ein Datum innerhalb eines spezifizierten Bereichs liegt. Er unterstützt die Validierung sowohl für Datumswerte als auch für Datum-Uhrzeit-Werte, mit konfigurierbaren inklusiven/exklusiven Grenzen und optionaler Uhrzeit-Validierung.',
  'dateRangeValidator.example1Title': 'Beispiel 1: Datumsbereichsvalidierung',
  'dateRangeValidator.example2Title': 'Beispiel 2: Wählen Sie ein zukünftiges Datum',
  'dateRangeValidator.example2Desc':
    'Probieren Sie ein optionales Datum ab heute oder ein Pflichtdatum von morgen bis in fünf Tagen. Die Beispiele zeigen auch eine reine Obergrenze und einen ausgeschlossenen Endpunkt.',
  'dateRangeValidator.expiresRawLabel': 'Optionales Ablaufdatum',
  'dateRangeValidator.minDateError': 'Das Datum kann nicht früher als {{ minDate }} sein.',
  'dateRangeValidator.futureDaysLabel': 'Datum innerhalb der nächsten fünf Tage',
  'dateRangeValidator.invalidDate': 'Das Datum ist ungültig',
  'dateRangeValidator.maxDateError': 'Das Datum kann nicht später als {{ maxDate }} sein.',
  'dateRangeValidator.clarityMax': 'Das Datum ist zu spät (Clarity-Validierung)',
  'dateRangeValidator.clarityMin': 'Das Datum ist zu früh (Clarity Validation)',
  'dateRangeValidator.minMaxCallout':
    'Stimmen Sie native min/max-Hinweise mit dem Validator ab. Native Grenzen sind inklusive; setzen Sie die entsprechenden Flags auf true. Der Validator hält die Reactive-Forms-Gültigkeit unabhängig von Browserhinweisen.',
  'dateRangeValidator.example3Title': 'Beispiel 3: Datum und Zeitbereich-Validierung',
  'dateRangeValidator.example3Desc':
    'compareTime: true vergleicht Datum und Uhrzeit. Das Beispiel erlaubt lokale Zeiten von jetzt bis in fünf Tagen einschließlich beider Grenzen. Verwenden Sie für exakte Zeitpunkte einen expliziten Offset; sonst werden ohne compareTime nur lokale Kalendertage verglichen.',
  'dateRangeValidator.dateTimeExpires': 'Befristungsdatum',
  'dateRangeValidator.dateTimeMinError': 'Die Datumszeit kann nicht früher sein als {{ minDate }}',
  'dateRangeValidator.dateTimeMaxError': 'Die Datumszeit kann nicht später als {{ maxDate }} sein.',
  'dateRangeValidator.returnsDesc': 'Eine Validator-Funktion, die mit Angular Reactive Forms verwendet werden kann.',
  'dateRangeValidator.validationErrors': 'Validierungsfehler',
  'dateRangeValidator.errInvalidDate':
    'Wird zurückgegeben, wenn das Datum ungültig ist (z. B. "2023-13-01" oder "Hallo-Welt")',
  'dateRangeValidator.errMinDate':
    'Der Wert verletzt diese Grenze. Der Fehlerwert ist die Grenze als ISO-Zeichenfolge; Gleichheit ist nur mit dem entsprechenden inclusive-Flag true erlaubt.',
  'dateRangeValidator.errMaxDate':
    'Der Wert verletzt diese Grenze. Der Fehlerwert ist die Grenze als ISO-Zeichenfolge; Gleichheit ist nur mit dem entsprechenden inclusive-Flag true erlaubt.',
  'dateRangeValidator.apiSummary': 'Prüft Datumswerte anhand der optionalen Grenzen minDate und maxDate.',
  'dateRangeValidator.paramOptions': 'DateRangeOptions konfiguriert minDate, maxDate und Inklusivitätsflaggen.',
  'dateRangeValidator.optMinDate': 'Mindestannehmbares Datum.',
  'dateRangeValidator.optMaxDate': 'Höchstannehmbares Datum.',
  'dateRangeValidator.optMinInclusive': 'Untere Grenze einschließen. Standard: false.',
  'dateRangeValidator.optMaxInclusive': 'Obere Grenze einschließen. Standard: false.',
  'rangePipe.overview':
    'Der <code>range</code>-Pipe generiert eine Liste von Zahlen innerhalb eines spezifizierten Bereichs, was ideal ist, um Dropdown-Optionen, Pagination-Steuerungen oder jeden Szenario, in dem numerische Sequenzen in Templates benötigt werden, zu erstellen. Wenn Sie in Angular-Templates arbeiten, können Sie möglicherweise eine Liste von Zahlen für die Iteration generieren. Zum Beispiel, wenn Sie die Zahl 20 haben und eine Liste von 1 bis 20 erstellen möchten, um sie in einer Dropdown-Liste anzuzeigen, kann Angulars <code>@for</code>-Direktive nicht direkt über eine Zahl iterieren. Obwohl Sie diese Liste in TypeScript generieren können, gibt es Szenarien, in denen die Liste direkt im Template generiert werden soll.',
  'rangePipe.callout1':
    'Das <code>range</code>-Pipe erzeugt eine Reihe von Zahlen (positiv und/oder negativ), die vom Start bis zum <strong> fortschreiten, aber nicht enthalten, end</strong>.',
  'rangePipe.callout2':
    'Ein Schritt von -1 wird verwendet, wenn ein negativer Start ohne Ende oder Schritt angegeben wird.',
  'rangePipe.callout3': 'Wenn das Ende nicht angegeben ist, wird es mit Start gestartet und dann auf 0 gesetzt.',
  'rangePipe.callout4':
    'Eine <code>range</code>-Funktion ist auch für den Einsatz in TypeScript verfügbar, die aus <code>ngx-lift</code> importiert werden kann.',
  'rangePipe.example1Title': 'Beispiel 1: Grundbereich',
  'rangePipe.example1Desc': 'Arrays mit unterschiedlichen Start- und Endwerten generieren:',
  'rangePipe.example2Title': 'Beispiel 2: Mit Schrittwert',
  'rangePipe.example2Desc': 'Arrays mit einem benutzerdefinierten Schrittwert generieren:',
  'rangePipe.example3Title': 'Beispiel 3: Rückwärts-Array',
  'rangePipe.example3Desc': 'Arrays in umgekehrter Reihenfolge erzeugen:',
  'rangePipe.example4Title': 'Beispiel 4: Dropdown-Auswahl',
  'rangePipe.example4Desc':
    'Generieren Sie CPU-Zählungsoptionen für einen Dropdown. Dies ist nützlich, wenn Sie eine Liste von Computern mit unterschiedlichen maximalen CPU-Zählungen anzeigen und Benutzern die Möglichkeit geben, einen CPU-Bereich auszuwählen.',
  'rangePipe.cpuLabel': 'CPU Anzahl auswählen',
  'rangePipe.cpuOption': '{{ count }} CPU(s)',
  'rangePipe.returnsDesc': 'Eine Reihe von Zahlen innerhalb des angegebenen Bereichs.',
  'rangePipe.apiSummary':
    'Angular-Pipeline, die eine Liste von Zahlen innerhalb eines spezifizierten Bereichs generiert.',
  'rangePipe.paramValue':
    'Array mit Angabe [Ende], [Start, Ende], [Start, Ende, Schritt] oder [Start, Ende, Schritt, inklusive].',
  'isHttpsPipe.overview':
    'Der <code>isHttps</code>-Pipe ist eine Angular-Pipe, die prüft, ob eine URL-String den HTTPS-Protokoll verwendet. Sie ist nützlich für bedingte Rendering, Validierung oder Sicherheitsüberprüfungen in Templates. Ein entsprechender <code>isHttps</code>-Nutzfunktion ist ebenfalls verfügbar für die Verwendung in TypeScript.',
  'isHttpsPipe.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'isHttpsPipe.example1Desc': 'Prüfen Sie, ob ein URL HTTPS-Protokoll verwendet:',
  'isHttpsPipe.example2Title': 'Beispiel 2: Bedingtes Rendering',
  'isHttpsPipe.example2Desc': 'Bedingt Render-Komponenten basierend auf HTTPS-Status:',
  'isHttpsPipe.example3Title': 'Beispiel 3: Sicherheitsvalidierung',
  'isHttpsPipe.example3Desc': 'Anzeige von Sicherheitsindikatoren auf der Grundlage des Protokolls:',
  'isHttpsPipe.apiSummary': 'Angular-Pipe, die prüft, ob eine URL-String den HTTPS-Protokoll verwendet.',
  'isHttpsPipe.paramValue': 'Der zu prüfende URL String.',
  'isHttpsPipe.returnsDesc': 'wahr, wenn das URL HTTPS-Protokoll verwendet, andernfalls false.',
  'arrayJoinPipe.overview':
    'Die <code>arrayJoin</code>-Pipe ist eine Angular-Pipe, die Elemente eines Arrays in einen String zusammenfügt, wobei ein spezifizierter Trennzeichen verwendet wird. Sie bietet eine bequeme Möglichkeit, Array-Daten als kommagetrennte oder zustandsabhängige Strings in Templates anzuzeigen.',
  'arrayJoinPipe.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'arrayJoinPipe.example1Desc': 'Verbinden Sie Array-Elemente mit dem Standard-Komma-Separator:',
  'arrayJoinPipe.example2Title': 'Beispiel 2: Benutzerdefinierte Trenner',
  'arrayJoinPipe.example2Desc': 'Verwenden Sie verschiedene Separatoren für verschiedene Anwendungsfälle:',
  'arrayJoinPipe.example3Title': 'Beispiel 3: Numerische Arrays',
  'arrayJoinPipe.example3Desc': 'Numerische Arrays mit verschiedenen Separatoren verbinden:',
  'arrayJoinPipe.apiSummary':
    'Angular-Pipe, die Elemente eines Arrays in einen String zusammenfügt, wobei ein spezifizierter Trennzeichen verwendet wird.',
  'arrayJoinPipe.paramValue': 'Das zu verbindende Array. Wenn kein Array, gibt den Wert as-is zurück.',
  'arrayJoinPipe.paramSeparator':
    '(Optional) Die Trennzeichenkette, die zwischen den Elementen verwendet werden soll. Voreinstellung zu ",".',
  'arrayJoinPipe.returnsDesc':
    'Ein String, der die verbundenen Array-Elemente enthält, oder der ursprüngliche Wert, wenn nicht ein Array.',
  'maskPipe.overview':
    'Die <code>mask</code>-Pipe ist eine Angular-Pipe, die sensible String-Daten durch Asterisks ersetzt, während sie eine konfigurierbare Anzahl von Zeichen am Anfang und Ende beibehält. Sie ist ideal für die Verberung von sensiblen Informationen in Benutzeroberflächen, wie Kreditkartennummern, Telefonnummern oder API-Schlüsseln.',
  'maskPipe.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'maskPipe.example1Desc':
    'Maske empfindliche Zeichenketten mit Standardeinstellungen (6 Zeichen am Anfang und Ende sichtbar):',
  'maskPipe.example2Title': 'Beispiel 2: Benutzerdefinierte Maskenoptionen',
  'maskPipe.example2Desc': 'Passen Sie die Anzahl der sichtbaren Zeichen am Anfang und am Ende des Strings an:',
  'maskPipe.example3Title': 'Beispiel 3: Kreditkarten-Maskierung',
  'maskPipe.example3Desc': 'Maskieren Sie Kreditkartennummern, während die letzten 4 Ziffern angezeigt werden:',
  'maskPipe.example4Title': 'Beispiel 4: Masken einschalten',
  'maskPipe.example4Desc': 'Bedingt sensible Daten anzeigen/verbergen:',
  'maskPipe.maskingConditions': 'Maskenbedingungen',
  'maskPipe.conditionsDesc': 'Das Rohr wird nach folgenden Bedingungen maskiert:',
  'maskPipe.cond1':
    'Die Länge des Eingabestrings muss größer sein als die Summe aus <code>unmaskedPrefixLength</code> und <code>unmaskedSuffixLength</code>.',
  'maskPipe.cond2':
    '<code>unmaskedPrefixLength</code> und <code>unmaskedSuffixLength</code> dürfen nicht negativ sein.',
  'maskPipe.cond3': 'Die Option <code>masked</code> muss <code>true</code> sein.',
  'maskPipe.condFallback':
    'Wenn eine dieser Bedingungen nicht erfüllt ist, wird der ursprüngliche String unverändert zurückgegeben.',
  'maskPipe.apiSummary': 'Angular-Pipe, die sensible String-Daten durch Asterisks ersetzt.',
  'maskPipe.paramValue': 'Der zu maskierende Eingabestring.',
  'maskPipe.paramOptions': 'Konfigurationsoptionen für das maskierende Verhalten.',
  'maskPipe.returnsDesc':
    'Der maskierte String, oder der ursprüngliche String, wenn die Maske deaktiviert ist oder der String zu kurz ist.',
  'maskPipe.optUnmaskedPrefixLength': 'Anzahl der Zeichen, die am Anfang entlarvt werden sollen. Voreinstellung auf 6.',
  'maskPipe.optUnmaskedSuffixLength': 'Anzahl der Zeichen, die am Ende entlarvt werden sollen. Standardwerte auf 6.',
  'maskPipe.optMaskChar': 'Zeichen zum maskieren. Defaults zu "*".',
  'maskPipe.optEnabled': 'Ob das maskieren aktiviert ist. Defaults to true.',
  'byteConverterPipe.overview':
    'Die <code>byteConverter</code>-Pipe konvertiert numerische Byte-Werte in menschenlesbare Dateigrößenstrings (z. B. „1,5 MB“, „2,3 GB“) mit lokalisierter Formatierung. Sie handhabt automatisch die Einheit-Konvertierung (BYTE, KB, MB, GB, TB) und unterstützt Internationalisierung mit Übersetzungen für mehrere Sprachen, einschließlich Englisch, Französisch, Chinesisch, Japanisch, Koreanisch, Deutsch, Spanisch, Italienisch, Portugiesisch und Russisch.',
  'byteConverterPipe.example1Title': 'Beispiel 1: Grundlegende Verwendung',
  'byteConverterPipe.example1Desc': 'Byte-Werte in menschenlesbares Format konvertieren:',
  'byteConverterPipe.example2Title': 'Beispiel 2: Dateigröße anzeigen',
  'byteConverterPipe.example2Desc': 'Dateigrößen in einem benutzerfreundlichen Format anzeigen:',
  'byteConverterPipe.example3Title': 'Beispiel 3: Verschiedene Einheitenumwandlungen',
  'byteConverterPipe.example3Desc': 'Das Rohr wandelt sich automatisch in die entsprechende Einheit um:',
  'byteConverterPipe.languageSupport': 'Sprachunterstützung',
  'byteConverterPipe.languageSupportDesc':
    'Die Pipe verwendet die Anwendungssprache <code>LOCALE_ID</code>, um die passende Einheitübersetzung zu bestimmen. Unterstützte Sprachen umfassen Englisch, Französisch, Chinesisch (vereinfacht und traditionell), Japanisch, Koreanisch, Deutsch, Spanisch, Italienisch, Portugiesisch (Brasilien) und Russisch. Wenn die Browser-Sprache nicht unterstützt wird, wird Englisch als Standard verwendet.',
  'byteConverterPipe.i18nCallout':
    'Um die lokale Unterstützung zu konfigurieren, beziehen Sie sich auf die <a href="https://angular.io/guide/i18n" target="_blank">Angular i18n Dokumentation</a>.',
  'byteConverterPipe.apiSummary':
    'Angular-Pipe, die eine Anzahl von Bytes in einen menschenlesbaren String-Format mit lokalisierter Formatierung konvertiert.',
  'byteConverterPipe.paramValue':
    '(Optional) Die Anzahl der zu konvertierenden Bytes. Gibt null zurück, wenn null, nicht definiert oder NaN.',
  'byteConverterPipe.returnsDesc':
    'Ein formatierter String mit entsprechender Einheit (B, KB, MB, GB, TB) auf Basis von Locale oder Null, wenn ungültig.',
  'datagridUtil.transformDesc':
    'Die Funktion wandelt den Clarity-Datengridzustand (mit Paginierung, Sortierung und Filterinformationen) in ein PageQuery-Objekt um. Hier ein Beispiel für die Transformation:',
  'datagridUtil.inputTitle': 'Eingabe: Clarity Datagrid State',
  'datagridUtil.outputTitle': 'Ausgabe: PageQuery Objekt',
  'datagridUtil.usageDesc':
    'Verwenden Sie convertToHttpParams in Ihrer Komponente, um Datagrid-Zustand für API-Anfragen zu konvertieren:',
  'common.save': 'Speichern',
  'common.submit': 'Absenden',
  'statusIndicator.inputIconStatus': 'Status dargestellt durch das Symbol.',
  'statusIndicator.inputIconSize': 'Icon-Größe, einschließlich sm, md, lg oder eine Pixel-Größe String.',
  'statusIndicator.inputTooltip': 'Optionaler Text auf Schweben oder Fokus angezeigt.',
  'statusIndicator.inputTooltipPosition': 'Tooltip-Position relativ zum Auslöser.',
  'tooltip.componentTypeExample': 'Inhalt des Bauteiltyps',
  'idleDetection.configIdleDuration': 'Sekunden der Inaktivität, bevor der Countdown beginnt.',
  'idleDetection.configTimeoutDuration': 'Countdowndauer in Sekunden vor dem Timeout.',
  'playground.copyFailed': 'Kopieren fehlgeschlagen. Bitte den Code manuell kopieren.',
  'header.partialLanguage': 'Teilweise Übersetzung; fehlende Texte werden auf Englisch angezeigt.',
  'form.masterPassword': 'Master-Passwort',
  'form.masterPasswordRequired': 'Master-Passwort ist erforderlich.',
  'grid.refresh': 'Aktualisieren',
  'grid.firstName': 'Vorname',
  'grid.lastName': 'Nachname',
  'grid.email': 'E-Mail',
  'grid.gender': 'Geschlecht',
  'grid.noDataFound': 'Keine Daten gefunden',
  'organizationExample.dtoIdOnly': 'Nur ID',
  'organizationExample.dtoReference': 'Referenz',
  'organizationExample.dtoFullEntity': 'Vollständige Entität',
  'home.claritySetup': 'Hinweise zur Einrichtung von Clarity Design System in Ihrem Projekt finden Sie in der',
  'home.clarityDocumentation': 'Clarity Design System Dokumentation',
  'resourceAsync.useResource': 'resourceAsync verwenden, wenn:',
  'resourceAsync.useComputed': 'computedAsync verwenden, wenn:',
  'resourceAsync.preferMutation':
    'Für Server schreibt, bevorzugen mutateResource. Legacy execute() Submissions müssen faul: true, reaktiv: false und Verhalten: execute.',
  'resourceAsync.useRead': 'Lokale Leseoperationen (GET) verwalten, mit reload() zum Refetchen.',
  'resourceAsync.useLocal':
    'Verwalten Sie optimistischen lokalen Zustand, zwischengespeicherte Werte oder Formular-Entwürfe mit set()/update().',
  'resourceAsync.useManual': 'Explizit eine Operation mit reload(), execute() oder reset() auslösen oder zurücksetzen.',
  'resourceAsync.useStatus': 'Verfolgen Sie Leerlauf, Laden, Nachladen, Beheben, Fehler und lokale Zustände.',
  'resourceAsync.useLazy': 'Deaktivieren Sie die anfängliche Ausführung mit faulem Laden.',
  'resourceAsync.useCancel':
    'Abbrechen ersetzt liest mit Schalter oder überlappende Operationen mit Auspuff zu unterdrücken.',
  'resourceAsync.useComputedReactive':
    'Wenn sich die Signalabhängigkeiten ändern, werden die async-Daten automatisch neu berechnet.',
  'resourceAsync.useComputedConcurrency': 'Wählen Sie Switch, Merge, Concat oder Abgasverhalten explizit.',
  'resourceAsync.useComputedValue':
    'Enthüllen Sie ein einzelnes Signal mit einem expliziten Fehlerfallback oder throwOnError-Richtlinie.',
  'resourceAsync.apiSummary':
    'Erstellt eine lokale reaktive Ressource mit asynchrone Zustand, Cancellation, explizite Ausführung und lokale Updates.',
  'resourceAsync.errorValuePolicy':
    'Bei einem Fehler wird der vorherige Wert standardmäßig gelöscht. Mit preserveValueOnError: true bleibt er erhalten.',
  'resourceAsync.notLoaded': 'Nicht geladen',
  'resourceAsync.noData': 'Keine Daten',
  'resourceAsync.lastUpdated': 'Zuletzt aktualisiert',
  'resourceAsync.topicTitle': 'Thema / Titel',
  'resourceAsync.keyConcepts': 'Schlüsselbegriffe:',
  'resourceAsync.patternBenefits': 'Mustervorteile:',
  'spinner.inputDecorative': 'Dekorativ standardmäßig. Definiert false, um das Laden als Status anzukündigen.',
  'spinner.inputLabel': 'Lokalisierte Statusbeschriftung; Standardeinstellung zur eingebauten Ladenachricht.',
  'fileReader.inputControlId': 'ID der nativen Eingabe, für die Assoziation mit einem Formular-Label.',
  'fileReader.inputAcceptFiles':
    'Akzeptierte Textdateitypen. Diese Komponente liest Text, keine beliebigen Binärdateien.',
  'fileReader.inputEncoded': 'Ausgeben von Text als Basis64, wenn aktiviert.',
  'fileReader.inputTextEncoding':
    'UTF-8 standardmäßig; wählen Sie latin1, wenn Sie Legacy base64 Byte-Strings verwenden.',
  'fileReader.inputMaxSize': 'Maximale Größe in MiB. Übergroße Dateien werden vor dem Lesen abgelehnt.',
  'fileReader.inputDisabled': 'Dateiauswahl und -entfernung deaktivieren.',
  'fileReader.outputChange': 'Ergibt Text oder base64 nach erfolgreicher Dateiauswahl.',
  'k8sRetryBackoff.paramJitter':
    'Fallback Jitter Strategie. Gleich Jitter wartet zwischen der Hälfte und die volle exponentielle Decke.',
  'k8sRetryBackoff.paramHintJitter': 'Zusätzliche zufällige Wartezeit nach einem Serverhinweis, in Millisekunden.',
  'k8sRetryBackoff.paramMaxDelay':
    'Maximale individuelle Wartezeit. Ein längerer Serverhinweis stoppt Wiederholungen, ohne den Hinweis zu verkürzen.',
  'k8sRetryBackoff.paramWaitBudget': 'Kumulatives geplantes Wartebudget; ohne Zeitaufwand für Netzanfragen.',
  'k8sRetryBackoff.paramMethods':
    'Nur-Interceptor-Methode Allowlist. POST/PATCH erfordern explizite Opt-In- und Endpunkt-Idempotenz.',
  'k8sRetryBackoff.paramRandom':
    'Zufällige Quelle liefert eine endliche Zahl in [0, 1), für deterministische Terminplanung.',
  'k8sRetryBackoff.retryContract':
    'Standard: fünf Versuche, exponentielle Fallback mit gleicher Jitter, bis 250ms Extra auf Server-Hinweise, 30 Sekunden pro Wartezeit und 60 Sekunden totaler geplannter Wartezeit. Oversized-Hinweise stoppen Retry. Interceptoren wiederholen idempotente Methoden standardmäßig; POST/PATCH benötigen eine Endpunkt-Garantie.',
  'k8sRetryBackoff.paramMinDelay':
    'Mindestfallback-Wartezeit für jede Jitter-Strategie; kann maxDelayMs nicht überschreiten. Serverhinweise sind unverändert.',
  'k8sRetryBackoff.paramStatuses':
    'Förderfähige HTTP-Statuse. Andere Fehler verbreiten sich unverändert; zusätzliche Statuse erfordern eine Endpoint-Überprüfung.',
  'k8sRetryBackoff.paramPredicate':
    'Extra-Fehlerfilter, angewendet nach der Statusprüfung. Es aktiviert POST/PATCH nicht alleine.',
  'k8sRetryBackoff.paramLogRetries':
    'Aktivieren Sie die Protokollierung erneut zu versuchen, nachdem die Verzögerung die Warte-Budget-Checks passiert.',
  'k8sRetryBackoff.paramLabel':
    'Protokoll-Etiketten. Generierte Abfang-Etiketten lassen Query-Strings und Fragmente aus; redact benutzerdefinierte Etiketten.',
  'k8sRetryBackoff.paramLogger':
    'Optionaler Logger mit attempt, maxRetries, delayMs, error und label. Sensible Fehlerdaten müssen geschwärzt werden; Fehler im Logger unterbrechen die Wiederholungsversuche nicht.',
  'k8sRetryBackoffInterceptor.postDefault': 'POST: Standardeinstellung (keine Wiederholung)',
  'k8sRetryBackoffInterceptor.postOptIn': 'POST: explizites Kubernetes-Opt-in',
  'k8sRetryBackoffInterceptor.postGateway': 'POST: Gateway 429 (abgelehnt)',
  'demoApi.key-value-inputs-demo.inputs.formArray':
    'Die FormArray-Instanz aus dem Elternkomponente, die die Schlüssel-Wert-Paare verwaltet.',
  'demoApi.key-value-inputs-demo.inputs.data':
    'Anfangsdaten, um die Form mit bestehenden Schlüssel-Wert-Paaren vorzufüllen.',
  'demoApi.key-value-inputs-demo.inputs.uniqueKey':
    'Auf <code>true</code> setzen, um die Validierung für eindeutige Schlüssel zu aktivieren. Nutzt <code>UniqueValidator</code> von ngx-lift.',
  'demoApi.key-value-inputs-demo.inputs.keyHelper': 'Hilfsteext für das Schlüssel-Eingabefeld.',
  'demoApi.key-value-inputs-demo.inputs.valueHelper': 'Hilfsteext für das Wert-Eingabefeld.',
  'demoApi.key-value-inputs-demo.inputs.addText': 'Text für die "Key-Value-Paar hinzufügen"-Schaltfläche.',
  'demoApi.key-value-inputs-demo.inputs.inputSize': 'Größe der Eingabefelder.',
  'demoApi.key-value-inputs-demo.inputs.buttonClass':
    'Benutzerdefinierte Klasse, die auf die "Key-Value-Paar hinzufügen"-Schaltfläche angewendet wird.',
  'demoApi.key-value-inputs-demo.inputs.smartMode':
    'Wenn auf <code>true</code> gesetzt, erstellt der Komponente automatisch ein Key-Value-Paar, wenn keine Key-Value-Eingaben vorhanden sind.',
  'demoApi.key-value-inputs-demo.inputs.keyPattern':
    'Wenn der Schlüssel-Steuerelement eine benutzerdefinierte reguläre Ausdrucksmuster übergeben muss. Sie können ein Objekt mit zwei Schlüsseln übergeben: <code>regex</code> und <code>message</code>. Das Eigenschafts-Message ist optional.',
  'demoApi.key-value-inputs-demo.inputs.valuePattern':
    'Ähnlich wie <code>keyPattern</code>, aber für die Validierung des Wertesteuerelements verwendet.',
  'demoApi.key-value-inputs-demo.outputs.removeKeyValue':
    'Ereignis, das ausgestrahlt wird, wenn ein Key-Value-Paar entfernt wird. Gibt den Index des entfernten Paares an.',
  'demoApi.key-value-inputs-demo.outputs.addKeyValue':
    'Ereignis, das ausgestrahlt wird, wenn ein neues Key-Value-Paar hinzugefügt wird.',
  'demoApi.multi-alerts-demo.methods.addAlert(options: Alert)':
    'Fügt ein neues Alert mit den angegebenen Optionen hinzu.',
  'demoApi.multi-alerts-demo.methods.deleteAlert(id: symbol)': 'Löscht ein Alert durch seine ID.',
  'demoApi.multi-alerts-demo.methods.clearAlerts()': 'Löscht alle Alerts.',
  'demoApi.multi-alerts-demo.alertProperties.content':
    'Die Alert-Nachricht. Sicherer HTML-Formatierung ist unterstützt.',
  'demoApi.multi-alerts-demo.alertProperties.alertType': 'Der Typ des Alerts.',
  'demoApi.multi-alerts-demo.alertProperties.actions':
    'Native Buttons. Jede Aktion bietet <code>label: string</code> und <code>onClick: () => void</code>.',
  'demoApi.multi-alerts-demo.alertProperties.isAppLevel': 'Ob dies ein Anwendungsebene-Alert ist.',
  'demoApi.multi-alerts-demo.alertProperties.targetSelector':
    'Der Selector (ID, Klasse, usw.) eines klickbaren Elements (Button, Link, usw.) innerhalb des Alert-Inhalts.',
  'demoApi.multi-alerts-demo.alertProperties.onTargetClick':
    'Callback wird ausgelöst, wenn das Element, das mit <code>targetSelector</code> im Alert-Inhalt geklickt wird, geklickt wird.',
  'demoApi.theme-toggle-demo.componentInputs.lang': 'Explicite Sprachcode für lokalisierte Tooltips.',
  'demoApi.theme-toggle-demo.componentOutputs.changeTheme':
    "Sendet <code>ClarityTheme</code> ('light' | 'dark') immer wieder aus, wenn das Thema umgeschaltet wird.",
  'demoApi.theme-toggle-demo.serviceProperties.theme': "Aktives Thema ('light' | 'dark').",
  'demoApi.theme-toggle-demo.serviceMethods.setTheme(newTheme: ClarityTheme)':
    'Das Thema festlegt, speichert es in der Speicherung ab und aktualisiert den DOM.',
  'demoApi.timeline-wizard-demo.wizardInputs.timelineSteps':
    'Eine Liste von <code>TimelineStep</code>-Objekten, die die Schritte des Assistenten darstellen.',
  'demoApi.timeline-wizard-demo.wizardInputs.live':
    'Steuert, ob Schrittkomponenten beim Klicken der Vor/NAchschaltknöpfe zerstört werden sollen.',
  'demoApi.timeline-wizard-demo.wizardInputs.confirmButtonText':
    'Der Text für die "Fertig"-Schaltfläche im letzten Schritt.',
  'demoApi.timeline-wizard-demo.wizardOutputs.confirmed':
    'Sendet alle vorherigen Schritte-Daten aus, wenn die "Fertig"-Schaltfläche im letzten Schritt geklickt wird.',
  'demoApi.timeline-wizard-demo.wizardOutputs.canceled': 'Sendet eine Nachricht, wenn der Assistent abgebrochen wird.',
  'demoApi.timeline-wizard-demo.wizardOutputs.finished':
    'Sendet eine Nachricht, wenn der Assistent erfolgreich abgeschlossen wird.',
  'demoApi.timeline-wizard-demo.wizardMethods.cancel()':
    'Bricht den Assistenten ab und sendet das <code>canceled</code>-Ereignis.',
  'demoApi.timeline-wizard-demo.wizardMethods.nextStep()': 'Wechselt zu dem nächsten Schritt im Assistenten.',
  'demoApi.timeline-wizard-demo.wizardMethods.previousStep()': 'Wechselt zu dem vorherigen Schritt im Assistenten.',
  'demoApi.timeline-wizard-demo.baseProperties.allStepsData':
    'Eine Liste, die die Daten aller Assistentenschritte enthält. Verfügbare als Eingabepropertie, zugänglich in <code>ngOnInit</code> und späteren Lebenszyklus-Hooks.',
  'demoApi.timeline-wizard-demo.baseProperties.currentStepData':
    'Daten des aktuellen Schritts oder <code>null</code>, wenn nicht verfügbar. Verfügbare als Eingabepropertie, zugänglich in <code>ngOnInit</code> und späteren Lebenszyklus-Hooks.',
  'demoApi.timeline-wizard-demo.baseProperties.form':
    'Der mit dem Schritt verbundene Formgruppe. Auf <code>null</code> setzen, wenn ein Schritt keine Form hat. Dieses Eigenschaft in Ihrem Schrittkomponente überschreiben.',
  'demoApi.timeline-wizard-demo.baseProperties.next$':
    'Ein Observable, das ausgestoßen wird, wenn die "Next"-Schaltfläche geklickt wird. Überschreiben, um benutzerdefinierte Aktionen auszuführen, wie z. B. API-Anfragen.',
  'demoApi.timeline-wizard-demo.baseProperties.stepInvalid': 'Gibt an, ob die Form des Schritts ungültig ist.',
  'demoApi.timeline-wizard-demo.baseMethods.formValueToData()':
    'Konvertiert den Wert der Form des Schritts in Daten. Überschreiben Sie diese Methode, wenn die Struktur der Form nicht mit der Schritt-Daten-Struktur übereinstimmt.',
  'demoApi.timeline-wizard-demo.baseMethods.dataToFormValue(data)':
    'Konvertiert Schritt-Daten in den Formwert, der für <code>patchValue</code> verwendet werden kann. Überschreiben Sie diese Methode, wenn die Struktur der Form nicht mit der Schritt-Daten-Struktur übereinstimmt.',
  'demoApi.timeline-wizard-demo.stepProperties.state':
    "Der Zustand des Schritt-Timelines (z. B. 'not-started', 'current', 'success', 'error').",
  'demoApi.timeline-wizard-demo.stepProperties.header': 'Der Header des Schritt-Timelines.',
  'demoApi.timeline-wizard-demo.stepProperties.title':
    'Der Titel des Schritt-Timelines, der als Identifikator dient (sollte eindeutig sein). Kann verwendet werden, um Schritt-Daten über <code>getStepData</code> zu finden.',
  'demoApi.timeline-wizard-demo.stepProperties.id':
    'Die ID des Schritt-Timelines, die als primäre Identifikator dient. Wenn keine ID angegeben wird, wird der Titel als Identifikator verwendet. Kann verwendet werden, um Schritt-Daten über <code>getStepData</code> zu finden.',
  'demoApi.timeline-wizard-demo.stepProperties.description': 'Die Beschreibung des Schritt-Timelines.',
  'demoApi.timeline-wizard-demo.stepProperties.component':
    'Der Angular-Komponente, die mit dem Schritt-Timelines verbunden ist. Muss <code>TimelineBaseComponent</code> erweitern.',
  'demoApi.timeline-wizard-demo.stepProperties.data':
    'Schritt-Daten, die vom Schritt-Timelines-Wizard-Komponente in Form-Daten konvertiert und an das Schritt-Komponente als <code>currentStepData</code> übergeben werden.',
  'demoApi.timeline-wizard-demo.serviceProperties.currentStepIndex': 'Erhält den Index des aktuellen Schritts.',
  'demoApi.timeline-wizard-demo.serviceProperties.isFirstStep': 'Prüft, ob der aktuelle Schritt der erste Schritt ist.',
  'demoApi.timeline-wizard-demo.serviceProperties.isLastStep': 'Prüft, ob der aktuelle Schritt der letzte Schritt ist.',
  'demoApi.timeline-wizard-demo.serviceProperties.currentStep': 'Erhält das aktuelle Schritt-Objekt.',
  'demoApi.timeline-wizard-demo.serviceProperties.currentStepData': 'Erhalte die Daten des aktuellen Schritts.',
  'demoApi.timeline-wizard-demo.serviceProperties.allStepsData':
    'Erhalte die Daten aller zu überprüfenden Schritte. Gibt ein Array mit Schrittidentifikatoren und Daten zurück.',
  'demoApi.timeline-wizard-demo.serviceMethods.getStepData<T>(key: string)':
    'Erhalte die Daten eines spezifischen Schritts durch seine ID oder Titel. Gibt <code>null</code> zurück, wenn der Schritt nicht gefunden wird.',
  'demoApi.toast-demo.methods.addToast(options: ToastOptions)':
    'Erstelle eine Toast-Nachricht mit den angegebenen Optionen.',
  'demoApi.toast-demo.methods.success(options: ToastOptions)':
    'Erstelle eine Erfolgs-Nachricht mit den angegebenen Optionen.',
  'demoApi.toast-demo.methods.info(options: ToastOptions)':
    'Erstelle eine Informations-Nachricht mit den angegebenen Optionen.',
  'demoApi.toast-demo.methods.warning(options: ToastOptions)':
    'Erstelle eine Warnungsnachricht mit den angegebenen Optionen.',
  'demoApi.toast-demo.methods.error(options: ToastOptions)':
    'Erstelle eine Fehlernachricht mit den angegebenen Optionen.',
  'demoApi.toast-demo.toastOptions.title': 'Der Titel der Toast-Nachricht.',
  'demoApi.toast-demo.toastOptions.description': 'Die Beschreibung der Toast-Nachricht.',
  'demoApi.toast-demo.toastOptions.toastType': 'Der Typ der Toast-Nachricht.',
  'demoApi.toast-demo.toastOptions.date': 'Ein relativer Timestamp (z. B. "1h vorher").',
  'demoApi.toast-demo.toastOptions.manualClosable': 'Ob die Toast-Nachricht manuell geschlossen werden kann.',
  'demoApi.toast-demo.toastOptions.timeoutSeconds':
    'Die Anzahl der Sekunden, bis die Toast-Nachricht automatisch geschlossen wird. Wenn nicht angegeben, wird der Standardwert des Containers verwendet.',
  'demoApi.toast-demo.toastOptions.primaryButtonText': 'Text für die primäre Aktionstaste.',
  'demoApi.toast-demo.toastOptions.primaryButtonClick': 'Funktion zum Umschalten der primären Taste.',
  'demoApi.toast-demo.toastOptions.secondaryButtonText': 'Text für die sekundäre Aktionsschaltfläche.',
  'demoApi.toast-demo.toastOptions.secondaryButtonClick':
    'Callback-Funktion für den Klick auf die sekundäre Schaltfläche.',
  'demoApi.toast-demo.toastOptions.closed': 'Callback-Funktion, die aufgerufen wird, wenn der Toast geschlossen wird.',
  'demoApi.toast-demo.containerInputs.timeoutSeconds': 'Standardzeitraum in Sekunden für Toasts.',
  'demoApi.toast-demo.containerInputs.manualClosable': 'Ob Toasts standardmäßig manuell geschlossen werden können.',
  'demoApi.toast-demo.containerInputs.topOffset': 'Abstand vom oberen Rand des Bildschirms in Pixeln.',
  'demoApi.tooltip-demo.inputs.cllTooltip':
    'Einfacher Stringinhalt für den Tooltip. Kann als Abkürzung für <code>cllTooltipContent</code> verwendet werden.',
  'demoApi.tooltip-demo.inputs.cllTooltipContent':
    'Der Inhalt, der im Tooltip angezeigt wird. Kann ein String, ein Template-Referenz, eine Komponentenreferenz oder ein Komponententyp sein.',
  'demoApi.tooltip-demo.inputs.cllTooltipContentContext':
    'Der Kontextobjekt, das an den Template weitergegeben wird, wenn <code>TemplateRef</code> als Inhalt verwendet wird.',
  'demoApi.tooltip-demo.inputs.cllTooltipWidth': 'Breite des Tooltip in Pixeln.',
  'demoApi.tooltip-demo.inputs.cllTooltipPosition':
    "Position des Tooltip relativ zum Element. Die Optionen umfassen 'tooltip-top-right', 'tooltip-top-left' usw.",
  'demoApi.tooltip-demo.inputs.cllTooltipHideDelay':
    'Verzögerung in Millisekunden, bevor der Tooltip nach Maus-Verlassen versteckt wird.',
  'demoApi.mutate-resource.mutateResourceApiProps.mutation':
    'Async-Funktion oder Observable, die die serverseitige Schreiboperation ausführt.',
  'demoApi.mutate-resource.mutateResourceApiProps.options.invalidateTags':
    'Tags, die bei erfolgreicher Schreiboperation ungültig gemacht werden. Dies plant sofort Refetchs für aktive Abfragen planen.',
  'demoApi.mutate-resource.mutateResourceApiProps.options.concurrency':
    'Strategie für überlappende Aufrufe: parallel (Standard), exhaust (Verbindungen in der Luft), concat (Warteschlange).',
  'demoApi.mutate-resource.mutateResourceApiProps.options.injector':
    'Optionale explizite Angular Injector für Signal-Registrierung außerhalb des Injektionskontexts.',
  'demoApi.mutate-resource.mutateResourceApiProps.options.client':
    'Optionale Überschreibung des QueryClient (Standardwert ist der QUERY_CLIENT-Token).',
  'demoApi.mutate-resource.mutateResourceRefApiProps.value':
    'Signal, das das letzte erfolgreich gelöste Mutationsergebnis hält.',
  'demoApi.mutate-resource.mutateResourceRefApiProps.error':
    'Signal, das das jüngste Mutationsergebnis oder null bei einem gesunden Zustand hält.',
  'demoApi.mutate-resource.mutateResourceRefApiProps.status': 'Fein granulare Zustand des Mutationssystems.',
  'demoApi.mutate-resource.mutateResourceRefApiProps.isLoading':
    'Wahr, solange die Mutationsoperation ausgeführt wird.',
  'demoApi.mutate-resource.mutateResourceRefApiProps.mutate(args)':
    'Trigger die Mutation mit Argumenten und gibt einen Promise zurück, der mit dem Ergebnis oder einer Ablehnung abgeschlossen wird.',
  'demoApi.query-resource.queryResourceApiProps.definition':
    'Reaktive Factory mit einem Observable- oder Promise-Loader; undefined deaktiviert die Ressource.',
  'demoApi.query-resource.queryResourceApiProps.options.pollInterval':
    'Millisekunden zwischen abgeschlossenen Anfragen. Koordiniert über alle aktiven Beobachter.',
  'demoApi.query-resource.queryResourceApiProps.options.injector':
    'Optionale explizite Angular Injector für die Registrierung von Signalen außerhalb des Injektionskontexts.',
  'demoApi.query-resource.queryResourceApiProps.options.client':
    'Optionale explizite Überschreibung des QueryClient (Standardwert ist der QUERY_CLIENT-Token).',
  'demoApi.query-resource.queryResourceDefinitionProps.key':
    'Array von JSON-kompatiblen Werten, die eindeutig die Abfrage identifizieren (z. B. ["user", id]).',
  'demoApi.query-resource.queryResourceDefinitionProps.loader':
    'Datenloader, der { abortSignal, refresh } erhält. Observable-Lesungen werden automatisch nach der ersten Emission abgeschlossen.',
  'demoApi.query-resource.queryResourceDefinitionProps.tags':
    'Optionale Tags für die Invalidierung des Caches (z. B. [{ type: "users" }]).',
  'demoApi.query-resource.queryResourceDefinitionProps.staleTime':
    'Dauer in Millisekunden, bis geladene Daten als veraltet angesehen werden.',
  'demoApi.query-resource.queryResourceDefinitionProps.gcTime':
    'Dauer in Millisekunden (Standardwert 5 Minuten), um unbeachtete Abfragen im Cache zu speichern.',
  'demoApi.query-resource.queryResourceDefinitionProps.cancelOnNoObservers':
    'Ob ein in der Pipeline befindlicher Transportantrag abgesetzt werden soll, wenn alle Beobachter vor der Vollendung des Prozesses abgebaut werden.',
  'demoApi.query-resource.queryResourceRefApiProps.value':
    'Signal mit den zuletzsten erfolgreich gelösten Abfrage-Daten.',
  'demoApi.query-resource.queryResourceRefApiProps.error':
    'Signal mit dem jüngsten Fehler oder null, wenn alles in Ordnung ist.',
  'demoApi.query-resource.queryResourceRefApiProps.status':
    'Feiner Status: "idle" | "loading" | "reloading" | "resolved" | "error".',
  'demoApi.query-resource.queryResourceRefApiProps.isLoading': 'Wahr, wenn der Status "loading" oder "reloading" ist.',
  'demoApi.query-resource.queryResourceRefApiProps.isStale':
    'Wahr, wenn die Daten die staleTime überschritten haben oder durch eine Mutation ungültig gemacht wurden.',
  'demoApi.query-resource.queryResourceRefApiProps.hasValue()':
    'Typ-Prädikat für die Einschränkung des Wertes() um undefined auszuschließen, wenn gültige Daten vorhanden sind.',
  'demoApi.query-resource.queryResourceRefApiProps.reload()':
    'Führt eine Hintergrund-Neuladung aus ohne die vorhandenen Daten zu löschen (Status: "reloading").',
  'demoApi.query-resource.queryResourceRefApiProps.execute()':
    'Erzwingt eine sofortige Neuladung und gibt ein Promise zurück, das mit dem Ergebnis abgeschlossen wird.',
  'demoApi.query-resource.queryResourceRefApiProps.destroy()':
    'Trennt diesen Beobachter ohne die gemeinsamen Abfragen zu beenden, wenn andere Beobachter noch vorhanden sind.',
  'demoApi.resource-async.definitionProperties.params':
    'Reiner reaktiver Parameter-Abfangfunktion. Lesen von Signalen hier werden verfolgt.',
  'demoApi.resource-async.definitionProperties.loader':
    'Faktor, der den neuesten Parametern und den Kontext.abortSignal erhält. Lesen von Signalen hier werden nicht verfolgt.',
  'demoApi.resource-async.optionsProperties.defaultValue':
    'Standardwert vor der ersten Abfrage; gewährleistet, dass value() immer ein T zurückgibt (nie undefined). Alias für initialValue.',
  'demoApi.resource-async.optionsProperties.preserveValueOnError':
    'Hält den letzten empfangenen oder lokalen Wert bei einem Fehler.',
  'demoApi.resource-async.optionsProperties.reactive':
    'Ob Parameter/Quelleabhängige Abhängigkeiten automatische Wiederausführung auslösen.',
  'demoApi.resource-async.optionsProperties.injector':
    'Optionale benutzerdefinierte Injector, wenn außerhalb eines ambienten Injection-Kontexts aufgerufen wird.',
  'demoApi.resource-async.optionsProperties.equal':
    'Benutzerdefinierte Gleichheitsvergleichs-Funktion, die an die unterliegende computed Signal-Verarbeitung weitergegeben wird.',
  'demoApi.resource-async.returnsProperties.value': 'Der aktuelle Wert des Ressourcen.',
  'demoApi.resource-async.returnsProperties.error': 'Der aktuelle Fehler, wenn vorhanden.',
  'demoApi.resource-async.returnsProperties.status':
    "Der aktuelle Status: 'idle' | 'loading' | 'reloading' | 'resolved' | 'local' | 'error'.",
  'demoApi.resource-async.returnsProperties.isLoading':
    "Signal, das true zurückgibt, wenn eine Fetch-Operation in Bearbeitung ist ('loading' oder 'reloading').",
  'demoApi.resource-async.returnsProperties.isIdle':
    "Signal, das true zurückgibt, wenn der Ressourcen in dem 'idle' Zustand ist (nie abgerufen).",
  'demoApi.resource-async.returnsProperties.hasValue()':
    'Typ-Prädikat-Verfeinerungswert für value() um undefined auszuschließen, wenn true.',
  'demoApi.resource-async.returnsProperties.reload()':
    'Manuell eine Wiederherstellung des Ressourcen auslösen. Ideal für Abfragen (GET).',
  'demoApi.resource-async.returnsProperties.execute()':
    'Manuell die Ausführung auslösen, die ein awaitables Promise zurückgibt. Ideal für Mutations (POST/PUT/DELETE).',
  'demoApi.resource-async.returnsProperties.set()':
    'Manuell den Ressourcenwert aktualisieren und den Status auf "local" wechseln.',
  'demoApi.resource-async.returnsProperties.update()':
    'Den Ressourcenwert mithilfe eines Updater-Funktion aktualisieren und den Status auf "local" wechseln.',
  'demoApi.resource-async.returnsProperties.reset()':
    "Den Ressourcen auf den ursprünglichen 'idle' Zustand zurücksetzen und laufende Operationen abbrechen.",
  'demoApi.resource-async.returnsProperties.destroy()':
    'Dauerhaft die Beobachtung beenden und laufende Arbeit abbrechen.',
  'demoApi.date-range-validator.optionsProperties.compareTime':
    'Ob der Zeitvergleich ebenfalls erfolgen soll. Standardwert ist false.',
  'certificate.loading': 'Zertifikat wird geladen…',
  'certificate.loadFailed':
    'Die Zertifikatsdetails konnten nicht geladen werden. Laden Sie die Seite neu und versuchen Sie es erneut.',
  'fileReader.validationUnavailable':
    'Die Zertifikatsprüfung konnte nicht geladen werden. Laden Sie die Seite neu und versuchen Sie es erneut.',
  'queryExamples.failureTitle': 'Fehler und Wiederherstellung',
  'queryExamples.failureIntro': 'Gültige Daten behalten, Lesevorgänge begrenzen und nur Fehlgeschlagenes wiederholen.',
  'queryExamples.initialFailure': 'Fehler beim ersten Lesen',
  'queryExamples.initialFailureMessage': 'Noch keine Daten. Wiederholen Sie diesen Lesevorgang.',
  'queryExamples.refreshFailure': 'Aktualisierungsfehler mit vorhandenen Daten',
  'queryExamples.refreshFailureMessage':
    'Aktualisierung fehlgeschlagen. Das letzte erfolgreiche Ergebnis bleibt sichtbar.',
  'queryExamples.failureData': 'Letzter erfolgreicher Wert: {0}',
  'queryExamples.retryRead': 'Lesen wiederholen',
  'queryExamples.failRefresh': 'Eine Aktualisierung scheitern lassen',
  'queryExamples.failObserver': 'Beobachterfehler simulieren',
  'queryExamples.automaticRetry': 'Begrenzte automatische Wiederholungen',
  'queryExamples.retryIntro': 'Zwei vorübergehende Fehler, dann Erfolg. Leser teilen eine Wiederholungsschleife.',
  'queryExamples.startRetry': 'Observable-Wiederholung starten',
  'queryExamples.startPromise': 'Promise-Wiederholung starten',
  'queryExamples.deadline': 'Zeitlimit für den Lesevorgang',
  'queryExamples.deadlineIntro': 'Dieser Lesevorgang liefert nie Daten. Das Zeitlimit beendet sein Abonnement.',
  'queryExamples.startDeadline': 'Hängenden Lesevorgang starten',
  'queryExamples.deadlineMessage': 'Zeitlimit überschritten. Sie können erneut versuchen.',
  'queryExamples.canceledReads': 'Beendete Abonnements: {0}',
  'queryExamples.partialFailure': '2. Partieller Listenfehler & Granulare Wiederherstellung',
  'queryExamples.mutationFailure': 'Schreibfehler',
  'queryExamples.mutationIntro':
    'Schreibvorgänge werden nicht automatisch wiederholt. Die Simulation lehnt vor der Ausführung ab.',
  'queryExamples.failWrite': 'Fehlgeschlagenen Schreibvorgang senden',
  'queryExamples.submitWrite': 'Schreibvorgang senden',
  'queryExamples.writeMessage': 'Schreiben fehlgeschlagen. Ihre Eingabe bleibt erhalten.',
  'queryExamples.failureEvents': 'Endgültige Lesefehler: {0}; Beobachterdiagnosen: {1}',
  'queryExamples.isInitialErrorDescription': 'True, wenn Lesen ohne zuvor erfolgreiche Daten scheitert.',
  'queryExamples.isRefreshErrorDescription':
    'True, wenn eine Aktualisierung scheitert und erfolgreiche Daten erhalten bleiben.',
  'queryExamples.updatedAtDescription': 'Zeitstempel des letzten erfolgreichen Lesevorgangs.',
  'queryExamples.failureCountDescription': 'Fehlversuche im aktuellen Lesevorgang; nach Erfolg null.',
  'queryExamples.failureReasonDescription': 'Letzter Versuchfehler oder endgültiger Zeitlimitfehler.',
  'queryExamples.nextRetryAtDescription': 'Zeitstempel der nächsten Wiederholung; beim Lesen oder danach null.',
  'queryExamples.retryDescription': 'Optionale begrenzte Wiederholungen. Standardmäßig deaktiviert.',
  'queryExamples.deadlineDescription':
    'Gesamtes Zeitlimit einschließlich Wartezeiten; false deaktiviert ein geerbtes Limit.',
  'queryExamples.recoveryFocusDescription': 'Aktualisierung beobachteter veralteter Daten bei Fokus aktivieren.',
  'queryExamples.recoveryReconnectDescription':
    'Aktualisierung beobachteter veralteter Daten nach Wiederverbindung aktivieren.',
  'queryExamples.title': 'Observable-Abfragen in der Praxis',
  'queryExamples.intro':
    'Diese Beispiele verwenden HttpClient mit einer lokalen Mock-API. Wechseln Sie den Mandanten, um getrennte Daten und Caches zu sehen.',
  'queryExamples.tenant': 'Mandant',
  'queryExamples.tenantA': 'Mandant A',
  'queryExamples.tenantB': 'Mandant B',
  'queryExamples.parallel': '1. Unabhängige parallele Anfragen',
  'queryExamples.health': 'Zustand',
  'queryExamples.refresh': 'Mandant aktualisieren',
  'queryExamples.fail': 'Nächste Mandantenabfrage fehlschlagen lassen',
  'queryExamples.tenantError': 'Mandantenabfrage fehlgeschlagen; Cache-Daten bleiben verfügbar.',
  'queryExamples.retry': 'Mandant erneut abfragen',
  'queryExamples.dependent': '2. Abhängige Anfrage und Aktualisierung nach Änderung',
  'queryExamples.databases': 'Datenbanken',
  'queryExamples.gate':
    'Die Datenbankabfrage wartet auf Mandantendaten. Cache-Daten bleiben während der Aktualisierung verfügbar.',
  'queryExamples.name': 'Datenbankname',
  'queryExamples.create': 'Datenbank erstellen',
  'queryExamples.createError': 'Erstellen fehlgeschlagen. Wiederholen Sie den Vorgang.',
  'queryExamples.databaseError': 'Datenbankaktualisierung fehlgeschlagen.',
  'queryExamples.retryDatabases': 'Datenbanken erneut abfragen',
  'queryExamples.snapshot': 'observeQueryObservable: {0}, {1} Datenbanken',
  'queryExamples.service': '3. Drei Dienstaufrufer teilen eine Anfrage',
  'queryExamples.serviceIntro':
    'fetchQueryObservable liefert ein Ergebnis und endet. observeQueryObservable sendet fortlaufend Cache-Snapshots.',
  'queryExamples.mount': 'Dienst-Widgets anzeigen',
  'queryExamples.refreshWidgets': 'Dienst-Widgets aktualisieren',
  'queryExamples.widget': 'Widget {0}: Mandant {1}, {2}',
  'queryExamples.counts': 'Anzahl der HTTP-Anfragen:',
  'queryExamples.dynamic': '1. Dynamische parallele Abfragen',
  'queryExamples.dynamicIntro':
    'queryResources ordnet ausgewählte IDs unabhängigen Beobachtern zu. Umsortieren erhält Beobachter; Entfernen einer ID beendet ihren Beobachter.',
  'queryExamples.one': 'Nur Mandant A',
  'queryExamples.both': 'Beide Mandanten',
  'queryExamples.reverse': 'Reihenfolge umkehren',
  'queryExamples.empty': 'Auswahl löschen',
  'queryExamples.databaseA': 'Datenbank von Mandant A',
  'queryExamples.databaseB': 'Datenbank von Mandant B',
  'queryExamples.initialLoadingDescription': 'True beim Laden ohne erfolgreiche Daten.',
  'queryExamples.refreshingDescription': 'True beim Aktualisieren mit erhaltenen Cache-Daten.',
  'queryResources.k8sComparisonTitle': '3. Flottenüberwachung: Bulk-Aggregation vs. Granulare reaktive Sammlung',
  'queryResources.k8sComparisonDesc':
    'Vergleich zweier architektonischer Muster zur Überwachung verteilter Kubernetes-Clusterzustände: Monolithische Bulk-Aggregation (queryResource + forkJoin) vs. Granulare Abfragesammlung (queryResources).',
  'queryResources.traditionalTab': 'Ansatz 1: Bulk-Aggregation (queryResource)',
  'queryResources.traditionalDesc':
    'Aggregiert die gesamte Flotte in einem monolithischen Netzwerkaufruf. Head-of-Line-Blockierung: Der langsamste Cluster (APAC Edge @ 1200ms) verzögert die Anzeige aller Cluster.',
  'queryResources.granularTab': 'Ansatz 2: Granulare Sammlung (queryResources)',
  'queryResources.granularDesc':
    'Erstellt unabhängige reaktive Abfragen pro Cluster. Schnelle Cluster werden sofort gerendert (US-East @ 150ms). Einzelne Cluster können isoliert neu geladen werden.',
  'queryResources.refreshFleet': 'Gesamte Flotte aktualisieren',
  'queryResources.refreshCluster': 'Cluster aktualisieren',
  'queryResources.clusterName': 'Clustername',
  'queryResources.providerRegion': 'Anbieter / Region',
  'queryResources.activeNodes': 'Aktive Knoten',
  'queryResources.healthStatus': 'Zustand',
  'queryResources.latency': 'Latenz',
  'queryResources.actions': 'Aktionen',
  'queryResources.revalidatingNotice': 'Flotte wird im Hintergrund neu validiert... Daten bleiben interaktiv.',
  'queryResources.headOfLineWarning':
    'Head-of-Line-Blockierung aktiv: Alle 4 Cluster warten auf den langsamsten Cluster (APAC Edge ~1200ms). Wenn ein Cluster ausfällt, schlägt der gesamte Snapshot fehl, sofern keine individuelle Fehlerbehandlung vorliegt.',
  'queryResources.progressiveNotice':
    'Progressives Rendering aktiv: Schnelle Cluster (US-East 150ms, EU-Central 280ms) werden sofort interaktiv gerendert, während langsame Verbindungen noch geladen werden.',
  'queryResources.comparisonTableTitle': 'Architekturdimensionen im Vergleich',
  'queryResources.dimTitle': 'Dimension',
  'queryResources.dimArch': 'Architekturmuster',
  'queryResources.dimArchTraditional': 'Monolithisches forkJoin / Aggregierter Endpunkt',
  'queryResources.dimArchGranular': 'Unabhängige reaktive Sammlung (queryResources)',
  'queryResources.dimLatency': 'Latenz & Rendering',
  'queryResources.dimLatencyTraditional': 'Head-of-Line-Blockierung: UI wartet auf den langsamsten Cluster',
  'queryResources.dimLatencyGranular': 'Progressives Rendering: Jeder Cluster erscheint sofort bei Eintreffen',
  'queryResources.dimIsolation': 'Fehlerisolation',
  'queryResources.dimIsolationTraditional': 'Alles-oder-Nichts: Ein Fehler blockiert die gesamte Flotte',
  'queryResources.dimIsolationGranular':
    'Vollständige Fehlerkapselung: Fehlgeschlagener Cluster beeinträchtigt andere nicht',
  'queryResources.dimIdentity': 'Cache-Schlüssel & Identität',
  'queryResources.dimIdentityTraditional': 'Ein einziger monolithischer Schlüssel für alle Daten',
  'queryResources.dimIdentityGranular': 'Individueller atomarer Cache-Schlüssel pro Cluster-Entität',
  'queryResources.dimReload': 'Granularität von Neuladungen',
  'queryResources.dimReloadTraditional':
    'Nur vollständige Flotte kann neu geladen werden (Verschwendung von Bandbreite)',
  'queryResources.dimReloadGranular': 'Präzises Neuladen einzelner Cluster oder gesamter Flottentags',
  'queryResources.dimCache': 'Cache-Wiederverwendbarkeit',
  'queryResources.dimCacheTraditional': 'Nicht über verschiedene Ansichten oder Detailseiten hinweg teilbar',
  'queryResources.dimCacheGranular': 'Nahtlose Wiederverwendung zwischen Flotten- und Cluster-Detailansichten',
  'queryResources.prosConsTitle': 'Vor- und Nachteile im Überblick',
  'queryResources.prosTraditional':
    'Einfache Handhabung, wenn das Backend bereits einen aggregierten Batch-Endpunkt anbietet; genau ein Netzwerk-Roundtrip.',
  'queryResources.consTraditional':
    'Schlechte UX durch Latenzkopplung; Kaskadierendes Scheitern; ungeeignet für Dashboards mit unabhängigen Einzelaktionen.',
  'queryResources.prosGranular':
    'Optimale Benutzererfahrung durch progressives Laden; isolierte Fehlerbehandlung; granulare Aktionen und Cache-Wiederverwendung.',
  'queryResources.consGranular':
    'Höhere Anzahl einzelner HTTP-Anfragen bei großen Flotten (bei extrem großen Listen Pagination oder Batching empfohlen).',
  'queryResource.thFailures': 'Fehlgeschlagene Versuche',
  'queryResource.thNextRetry': 'Nächster Wiederholungsversuch',
  'queryGuide.selection': 'Verwandte Werkzeuge:',
  'queryGuide.basic': '1. Mit einem zwischengespeicherten Lesezugriff beginnen',
  'queryGuide.basicIntro':
    'Den Mandanten einmal erfassen, in key und loader verwenden und die Ergebnissignale lesen. Beim Aktualisieren bleibt der letzte erfolgreiche Wert erhalten.',
  'queryGuide.configure': 'Anwendungskonfiguration',
  'queryGuide.collectionIntro':
    'queryResources eignet sich für wechselnde Listen unabhängiger Lesezugriffe. Jeder Eintrag hat ein eigenes Cache-Ergebnis, einen Ladezustand und Wiederherstellungsaktionen.',
  'queryGuide.empty': 'Keine Einträge ausgewählt. Keine Lesezugriffe der Sammlung sind aktiv.',
  'queryGuide.partialIntro':
    'Eine Zeile schlägt fehl, während die andere verfügbar bleibt. Nur die fehlgeschlagene Zeile erneut laden.',
  'queryGuide.collectionContract':
    'Die Sammlung ist ein Signal geordneter Query-Referenzen. Umsortieren erhält Referenzen; Entfernen blendet Zeilen sofort aus und gibt Beobachter bei der effect-Ausführung frei. Doppelte kanonische Schlüssel werden abgewiesen.',
  'queryGuide.collectionLimits':
    'Pro Sammlung einen Datentyp verwenden und noch nicht bereite Einträge filtern. Anfragen starten parallel ohne Parallelitätsgrenze; große Auswahlen begrenzen oder paginieren. maxEntries entfernt keine aktiven oder ausstehenden Einträge.',
  'queryGuide.namingTitle': 'Benennung von Query- und Mutation-Referenzen',
  'queryGuide.namingHandles':
    'Verwenden Sie <code>userQuery</code> für eine Query, <code>tenantQueries</code> für eine Sammlung und <code>createMutation</code> für einen Schreibvorgang. <code>user</code> oder <code>tenant</code> bezeichnet die aufgelösten Daten.',

  'computedAsync.failSource': 'Quelle fehlschlagen lassen',
  'computedAsync.recoverSource': 'Quelle wiederherstellen',
  'computedAsync.readSignal': 'Signal lesen',
  'computedAsync.lastRead': 'Letzter Lesevorgang',
  'computedAsync.notRead': 'Noch nicht gelesen',
  'computedAsync.readError': 'Beim Lesen wurde ein Fehler geworfen; kein Erfolgswert wurde zurückgegeben.',
  'computedAsync.readDemoHint':
    'Lassen Sie die Quelle fehlschlagen und lesen Sie das Signal. Stellen Sie die Quelle wieder her und lesen Sie erneut.',
  'header.mitLicense': 'MIT-Lizenz',
  'alert.moreInfo': 'Weitere Informationen zum Serverfehler',
  'common.interfaceTitle': 'Schnittstelle {0}',
  'common.failed': 'Fehlgeschlagen',
  'common.error': 'Fehler',
  'common.pros': 'Vorteile',
  'common.cons': 'Nachteile',
  'common.componentN': 'Komponente {0}',
  'poll.filterParameter': 'Filterparameter (Signal)',
  'poll.filterAll': 'Alle ({0} Elemente)',
  'poll.filterActive': 'Aktiv ({0} Elemente)',
  'poll.filterInactive': 'Inaktiv ({0} Elemente)',
  'poll.activeFilter': 'Aktiver Filter',
  'poll.inProgress': 'Abfrage läuft...',
  'poll.sequence': 'Abfragesequenz',
  'poll.filteredBy': 'Gefiltert nach',
  'poll.totalResults': 'Ergebnisse insgesamt',
  'poll.lastTimestamp': 'Letzter Serverzeitstempel',
  'poll.recentLog': 'Letzte Abfrageauslöser und Ausführungsprotokoll',
  'poll.triggerWithFilter': 'Mit Filter ausgelöst: „{0}“',
  'poll.executing': 'Wird ausgeführt (HTTP-Verzögerung)',
  'poll.settled': 'Abgeschlossen',
  'k8sRetryBackoff.resultSuccess': 'Erfolgreich (HTTP {0})',
  'k8sRetryBackoff.resultFailure': 'Fehlgeschlagen (HTTP {0})',
  'k8sRetryBackoff.totalAttempts': '(Versuche insgesamt: {0})',
  'k8sRetryBackoff.failFast': 'HTTP {0} (sofort fehlgeschlagen)',
  'k8sRetryBackoff.overrideSucceeded': 'HTTP {0} (erfolgreich)',
  'k8sRetryBackoff.attempts': '(Versuche: {0})',
  'k8sRetryBackoff.exhaustedResult': 'Maximale Anzahl von Versuchen (5) erreicht. Anfrage abgelehnt.',
  'k8sRetryBackoff.non429Result':
    'Fehler {0}: Ein Fehler mit einem anderen Status als 429 wurde sofort ohne Wiederholung weitergegeben.',
  'k8sRetryBackoff.interceptorSuccess': 'Die Anfrage war nach einer Wiederholung durch den Interceptor erfolgreich.',
  'k8sRetryBackoff.disabledResult':
    'HTTP 429 wurde sofort zurückgegeben: Wiederholungen mit Backoff wurden über HttpContext deaktiviert.',
  'k8sRetryBackoff.postDefaultResult':
    'POST wurde nicht wiederholt: Wiederholungen von Schreibvorgängen müssen für den Endpunkt explizit aktiviert werden.',
  'k8sRetryBackoff.gatewayResult':
    'Gateway-429 wurde nicht wiederholt: Das konfigurierte Kubernetes-Prädikat hat den Fehler abgelehnt.',
  'k8sRetryBackoff.unrecoveredResult': 'Fehler {0}: Maximale Anzahl von Versuchen ohne Wiederherstellung erreicht.',
  'k8sRetryBackoff.customOverrideResult':
    'Die Anfrage war nach 2 Wiederholungen mit maxAttempts: 10, einer exponentiellen Basis von 200ms und equal jitter erfolgreich.',
  'k8sRetryBackoff.bypassedResult':
    'Die Anfrage ist sofort fehlgeschlagen (HTTP 429). Wiederholungen wurden durch K8S_RETRY_BACKOFF_CONFIG: false übersprungen.',
  'k8sRetryBackoff.operatorSuccess': 'Die Anfrage war nach einer Wiederholung erfolgreich.',
  'resourceAsync.lazyDemoTitle': 'Demo: Benutzer bei Bedarf laden',
  'resourceAsync.fallbackTitle': 'Fehlerbehandlung mit Ersatzwert',
  'resourceAsync.fallbackDescription':
    'Diese Ressource ruft einen ungültigen Endpunkt auf und verwendet bei einem Fehler einen Standardbenutzer:',
  'resourceAsync.throwOnErrorDescription':
    'Verwenden Sie <code>throwOnError: true</code>, um Fehler weiterzugeben, die nicht durch einen Ersatzwert behandelt werden. Der Fehler wird auch im Fehlersignal gespeichert.',
  'resourceAsync.throwOnErrorPolicy':
    'Mit <code>throwOnError: true</code> werden Fehler weitergegeben, wenn <code>onError</code> fehlt oder <code>undefined</code> zurückgibt. Ein von <code>onError</code> zurückgegebener Ersatzwert behandelt den Fehler und verhindert die Weitergabe.',
  'resourceAsync.mutationConfigTitle': 'Wichtige Konfiguration für Mutationen:',
  'resourceAsync.mutationLazy': '<code>lazy: true</code>: Nur bei ausdrücklichem Aufruf ausführen.',
  'resourceAsync.mutationExhaust':
    "<code>behavior: 'exhaust'</code>: Doppelte Übermittlungen verhindern, indem neue Anfragen während einer laufenden Anfrage ignoriert werden. Jeder Aufruf von <code>execute()</code> wartet auf das Ergebnis des aktiven Vorgangs.",
  'resourceAsync.mutationExecute':
    '<code>execute(): Promise&lt;T&gt;</code>: Eine Mutation auslösen und ihr Ergebnis abwarten oder ohne Warten aufrufen.',
  'resourceAsync.mutationBenefitsTitle': 'Warum diese Konfiguration für Mutationen geeignet ist:',
  'resourceAsync.mutationSubmit':
    '<code>lazy: true</code>: Das Formular erst übermitteln, wenn der Benutzer auf die Schaltfläche zum Absenden klickt.',
  'resourceAsync.mutationRepeatedClicks':
    "<code>behavior: 'exhaust'</code>: Wiederholte Klicks zum Absenden während der laufenden Anfrage ignorieren.",
  'resourceAsync.mutationAwait':
    '<code>execute(): Promise&lt;T&gt;</code>: <code>const res = await ref.execute()</code> verwenden oder ohne Warten aufrufen. Der vorherige Wert wird für einen klaren Ladezustand gelöscht.',
  'resourceAsync.mutationLoading':
    '<code>isLoading()</code>: Ladefortschritt anzeigen und die Schaltfläche zum Absenden deaktivieren.',
  'resourceAsync.mutationStatus':
    '<code>status()</code>: Erfolgs- und Fehlerzustände für die Rückmeldung an Benutzer verfolgen.',
  'resourceAsync.registrationDemoTitle': 'Interaktive Demo: Benutzerregistrierung',
  'resourceAsync.registrationDescription':
    "Senden Sie das Formular ab, um eine simulierte Registrierungs-API mit 70 % Erfolgsquote auszuprobieren. Mit <code>behavior: 'exhaust'</code> werden wiederholte Klicks während einer laufenden Anfrage ignoriert.",
  'resourceAsync.registrationFailed': 'Registrierung fehlgeschlagen: {0}',
  'resourceAsync.switchTitle': 'switch (Standard)',
  'resourceAsync.switchDescription':
    'Bricht die vorherige Anfrage ab, sobald eine neue beginnt. So bestimmt die neueste Anfrage die Daten. Dieses Standardverhalten eignet sich besonders für Lesevorgänge (GET-Anfragen).',
  'resourceAsync.exhaustDescription':
    'Ignoriert neue Anfragen, solange eine Anfrage läuft. Verhindert doppelte Vorgänge durch schnelle Klicks, etwa wiederholte Such- oder Seitenanfragen. Auch für Mutationen geeignet (Beispiel 5).',
  'resourceAsync.computedStateAdvice':
    'Verwenden Sie <code>computed()</code> statt Gettern, um Zustände aus Signals abzuleiten. Memoisierung vermeidet wiederholte Berechnungen und integriert sich in Angulars Reaktivität.',
  'resourceAsync.queryPreset': 'Abfragevorlage:',
  'resourceAsync.reset': 'Zurücksetzen',
  'resourceAsync.awaitExecute': 'execute() abwarten',
  'resourceAsync.statusLabel': 'Status:',
  'resourceAsync.activeQuery': 'Aktive Abfrage:',
  'resourceAsync.fetchingWithAbortSignal': 'Datenabruf mit AbortSignal…',
  'resourceAsync.category': 'Kategorie',
  'resourceAsync.requestInFlight': 'Läuft (Signal aktiv)',
  'resourceAsync.requestAborted': 'Abgebrochen (AbortSignal ausgelöst)',
  'resourceAsync.requestResolved': 'Abgeschlossen',
  'resourceAsync.requestLogLabel': 'Anfrage #{0} (Abfrage: „{1}“):',
  'resourceAsync.todoDemoTitle': 'Demo: Aufgabenstatus umschalten',
  'resourceAsync.completedLabel': 'Erledigt:',
  'resourceAsync.cacheFirstDemoTitle': 'Demo: Benutzerprofil mit Cache-Vorrang',
  'resourceAsync.counterDemoTitle': 'Demo: Bearbeitbarer Zähler',
  'resourceAsync.expert': 'Experte',
  'resourceAsync.nestedDemoTitle': 'Demo: Einträge mit Organisationen',
  'resourceAsync.definitionTitle': 'ResourceAsyncDefinition (deklarative Definition)',
  'resourceAsync.statusTitle': 'Ressourcenstatus',
  'resourceAsync.writableResourceIntro':
    '<code>resourceAsync</code> gibt eine <code>WritableResourceRef</code> mit <code>set()</code>, <code>update()</code> und <code>asReadonly()</code> zur manuellen Zustandsverwaltung zurück, entsprechend Angulars <code>WritableResource</code>-API.',
  'resourceAsync.decrementCounter': 'Zähler verringern',
  'resourceAsync.incrementCounter': 'Zähler erhöhen',
  'resourceAsync.nestedIntroduction':
    'Eine Liste kann Einträge enthalten, die zugehörige Organisationen, Benutzer oder Details abrufen. Dieses Beispiel zeigt einen Ansatz, Lade- und Fehlerzustände für jede Zeile unabhängig zu verwalten.',
  'resourceAsync.nestedInjector':
    'Übergeben Sie <code>&#123; injector: this.injector &#125;</code> über die Option <code>injector</code> in <code>ResourceRefOptions</code>, um <code>resourceAsync</code> dynamisch in Template-Hilfsmethoden oder Services zu erstellen, ohne <code>runInInjectionContext()</code>.',
  'resourceAsync.fullDocumentation': '📖 Vollständige Dokumentation:',
  'resourceAsync.seeDocumentation': 'Designleitfaden:',
  'resourceAsync.documentationDescription':
    'Enthält mehrere Ansätze, Entscheidungsbäume und Hinweise zum Einsatz der einzelnen Muster.',
  'resourceAsync.nestedOuter': 'Äußere Ressource: Die Eintragsliste hat einen eigenen Lade- und Fehlerzustand.',
  'resourceAsync.nestedInner':
    'Innere Ressourcen: Zugehörige Daten jedes Eintrags haben unabhängige Lade- und Fehlerzustände.',
  'resourceAsync.nestedLazy': 'Laden bei Bedarf: Daten erst nach einem Klick abrufen, um API-Aufrufe zu minimieren.',
  'resourceAsync.nestedIndependent':
    'Unabhängige Zustände: Jede Zeile verwaltet ihre eigene Ladeanzeige, Fehler und Daten.',
  'resourceAsync.nestedItemsFailed': 'Einträge konnten nicht geladen werden: {0}',
  'resourceAsync.nestedOrganizationFailed': 'Organisation konnte nicht geladen werden',
  'resourceAsync.nestedBenefitRequests': 'Minimale API-Aufrufe (nur benötigte Daten abrufen)',
  'resourceAsync.nestedBenefitStates': 'Eigene Lade- und Fehlerzustände je Zeile',
  'resourceAsync.nestedBenefitRetry': 'Fehlgeschlagene Abrufe unabhängig wiederholen',
  'resourceAsync.nestedBenefitCache':
    'Eine Ressource je orgId wiederverwenden; explizites Neuladen ruft die Daten erneut ab.',
  'resourceAsync.nestedBenefitScale': 'Gut für große Listen skalierbar',
  'resourceAsync.statusIdle':
    '<code>idle</code>: Noch nicht gestartet oder zurückgesetzt. <code>value()</code> liefert den konfigurierten Anfangs- oder Standardwert, sonst <code>undefined</code>.',
  'resourceAsync.statusLoading':
    '<code>loading</code>: Ein Vorgang lädt ohne beibehaltenes Ergebnis. <code>value()</code> liefert den konfigurierten Anfangs- oder Standardwert, sonst <code>undefined</code>.',
  'resourceAsync.statusReloading':
    '<code>reloading</code>: Erneuter Abruf läuft. <code>value()</code> behält die vorherigen Daten.',
  'resourceAsync.statusResolved': '<code>resolved</code>: Vorgang erfolgreich. <code>value()</code> enthält die Daten.',
  'resourceAsync.statusError':
    '<code>error</code>: Vorgang fehlgeschlagen. Vorherige Daten werden nur mit <code>preserveValueOnError</code> beibehalten; andernfalls gilt: <code>value()</code> liefert den konfigurierten Anfangs- oder Standardwert, sonst <code>undefined</code>.',
  'toast.greatTitle': 'Erfolgreiche Benachrichtigung',
  'toast.successMessage': 'Dies ist eine Erfolgsmeldung!',
  'toast.warningMessage': 'Dies ist eine Warnmeldung!',
  'toast.errorMessage': 'Dies ist eine Fehlermeldung. Sie wird nach 10 Sekunden automatisch geschlossen.',
  'toast.infoMessage': 'Dies ist der Standardtyp für Benachrichtigungen.',
  'toast.oneHourAgo': 'vor 1 Std.',
  'toast.primaryAction': 'Primäre Schaltfläche',
  'toast.secondaryAction': 'Sekundäre Schaltfläche',
  'toast.primaryClicked': 'Primäre Schaltfläche angeklickt',
  'toast.secondaryClicked': 'Sekundäre Schaltfläche angeklickt',
  'common.moreInfo': 'Weitere Informationen',
  'toast.openTabSimulation': 'Öffnen eines neuen Tabs simulieren',
  'common.details': 'Details',
  'common.dismiss': 'Schließen',
  'common.acknowledge': 'Bestätigen',
  'multiAlerts.dangerMessage':
    'Dies ist eine Gefahrenmeldung! Sie können sie über die Schaltfläche zum Schließen entfernen.',
  'multiAlerts.warningMessage': 'Warnmeldung! Sie können sie über die Schaltfläche zum Schließen entfernen.',
  'multiAlerts.successActions': 'Erfolgsmeldung mit nachfolgenden Aktionsschaltflächen.',
  'multiAlerts.detailsClicked': 'Detailaktion angeklickt!',
  'multiAlerts.dismissClicked': 'Schließaktion angeklickt!',
  'multiAlerts.newActions': 'Neue Meldung mit nachfolgenden Aktionsschaltflächen.',
  'multiAlerts.acknowledged': 'Bestätigt!',
  'multiAlerts.inlineClicked': 'Aktion erfolgreich ausgeführt!',
  'multiAlerts.inlineMessage':
    'Meldung mit <button type="button" class="btn btn-sm alert-action" id="click-target">Hier klicken</button> im Nachrichtentext.',
  'multiAlerts.standardAdded': 'Neue Standardmeldung um {0} hinzugefügt',
  'timelineWizard.canceledMessage': 'Abgebrochen',
  'timelineWizard.confirmedMessage':
    'Absenden bestätigt. Die Formulardaten stehen in der Konsole. Dies simuliert eine API-Anfrage.',
  'timelineWizard.finishedMessage': 'Abgeschlossen',
  'tooltip.componentAlert': 'Ich stamme aus der Meldungskomponente',
  'resourceAsync.todoUpdateFailed': 'Aufgabe konnte nicht aktualisiert werden',
  'resourceAsync.counterSaveFailed': 'Zähler konnte nicht gespeichert werden',
  'resourceAsync.counterSaved': 'Zähler gespeichert: {0}',
  'resourceAsync.usernameExists': 'Benutzername bereits vorhanden',
  'resourceAsync.registrationSuccess': 'Registrierung erfolgreich! Willkommen.',
  'resourceAsync.networkTimeout': 'Netzwerkzeitüberschreitung',
  'runtime.readFailure': 'Simulierter Lesefehler',
  'runtime.saveFailure': 'Simulierter Speicherfehler',
  'runtime.pollFailure': 'Simulierter Fehler bei periodischer Abfrage',
  'runtime.settingsSaveFailure': 'HTTP 500: Cluster-Einstellungen konnten nicht in der Datenbank gespeichert werden.',
  'isPromise.caseNative': 'Natives Promise.resolve()',
  'isPromise.caseAsync': 'Rückgabewert einer asynchronen Funktion',
  'isPromise.caseThenable': 'Benutzerdefiniertes Thenable-Objekt',
  'isPromise.caseObject': 'Einfaches Objekt',
  'isPromise.caseNullish': 'null / undefined',
  'isPromise.casePrimitive': 'Primitiver Wert',
  'isPromise.caseFunction': 'Funktion ohne .then',
  'idleDetection.activeStatus': 'Aktiv',
  'idleDetection.timeoutStatus': 'Zeitüberschreitung ausgelöst',
  'multiAlerts.newInlineMessage':
    'Meldung mit <button type="button" class="btn btn-sm alert-action" id="inline-click-target">Hier klicken</button> im Nachrichtentext.',
  'timelineWizard.review': 'Überprüfen',
  'queryResource.editFormTitle': 'queryResource + effect: ein bearbeitbares Formular befüllen',
  'queryResource.editFormDesc':
    'Laden Sie eine Entität mit queryResource und initialisieren Sie ein reaktives Formular mit einem Effect. Neue Abfragewerte setzen das Formular und ungespeicherte Änderungen zurück.',

  'toSignalForm.optionsLabTitle': 'Labor für Übermittlungsoptionen',
  'toSignalForm.optionsLabDesc':
    'Schalten Sie die Optionen um und vergleichen Sie Rohwert, Formularwert und bereinigte Nutzlast.',
  'toSignalForm.optionsLabSampleTitle': 'Beispielwerte',
  'toSignalForm.optionsLabSwitchesTitle': 'Übermittlungsoptionen',
  'toSignalForm.optionsLabColumnsTitle': 'Vergleich der Nutzlasten',
  'toSignalForm.optionsLabNickname': 'Spitzname',
  'toSignalForm.optionsLabCity': 'Stadt',
  'toSignalForm.optionsLabReset': 'Zurücksetzen',
  'toSignalForm.optionsLabStateTitle': 'Schlüssel der Nutzlast',
  'toSignalForm.optionsLabStateDesc': 'Schlüssel, die in jedem Schritt erhalten bleiben.',
  'toSignalForm.optionsLabHintIncludeDisabled': 'Werte deaktivierter Steuerelemente behalten.',
  'toSignalForm.optionsLabHintOmitEmptyStrings': 'Leere Zeichenfolgen entfernen.',
  'toSignalForm.optionsLabHintOmitNull': 'Null-Werte entfernen.',
  'toSignalForm.optionsLabHintOmitIf': 'Interne Felder über eine Schlüsselbedingung entfernen.',
  'toSignalForm.optionsLabHintOmit': 'Das nur für die Oberfläche benötigte Feld confirmEmail entfernen.',
  'toSignalForm.optionsLabHintDeep': 'Die Regeln auch in verschachtelten Objekten und Arrays anwenden.',

  'objectPath.overview':
    '<code>getValueByPath</code> liest einen eigenen verschachtelten Wert über einen Punktpfad; <code>deleteValueByPath</code> entfernt ihn direkt im Objekt. Geerbte und prototypbezogene Segmente werden nie aufgelöst.',
  'objectPath.playgroundTitle': 'Verschachtelten Wert lesen und löschen',
  'objectPath.playgroundDescription':
    'Ändern Sie die Pfade unten und wenden Sie danach das Löschen auf das Beispielobjekt an.',
  'objectPath.sampleTitle': 'Beispielobjekt',
  'objectPath.readPathLabel': 'Lesepfad',
  'objectPath.deletePathLabel': 'Löschpfad',
  'objectPath.resolvedTitle': 'Aufgelöster Wert',
  'objectPath.emptyValue': 'Kein eigener Wert an diesem Pfad',
  'objectPath.unsafePath': 'Der Pfad ist leer, ungültig oder enthält ein prototypbezogenes Segment.',
  'objectPath.applyDelete': 'Löschen anwenden',
  'objectPath.deleteSuccess': 'Eigene Eigenschaft entfernt.',
  'objectPath.deleteFailure': 'Es wurde nichts entfernt.',
  'objectPath.reset': 'Beispiel zurücksetzen',
  'objectPath.apiSummary': 'Liest oder entfernt eine eigene verschachtelte Eigenschaft über einen Punktpfad.',
  'objectPath.paramObj': 'Quellobjekt, das gelesen oder direkt geändert wird.',
  'objectPath.paramPath': 'Punktgetrennter Pfad eigener Eigenschaften; numerische Segmente adressieren Array-Indizes.',
  'objectPath.returnsGet': 'Der Wert am Pfad, sonst kein Wert, wenn er nicht aufgelöst werden kann.',
  'objectPath.returnsDelete':
    'Ein boolescher Wert, der nur dann wahr ist, wenn eine eigene Eigenschaft gelöscht wurde.',

  'downloadFile.overview':
    '<code>downloadFile</code> startet einen Browser-Download aus einer Zeichenfolge oder einem Blob. Der temporäre Link wird entfernt und die Objekt-URL im nächsten Task freigegeben; auf dem Server geschieht nichts.',
  'downloadFile.playgroundTitle': 'Textdatei erstellen',
  'downloadFile.playgroundDescription': 'Bearbeiten Sie Dateiname und Inhalt und starten Sie dann den Download.',
  'downloadFile.fileNameLabel': 'Dateiname',
  'downloadFile.contentLabel': 'Dateiinhalt',
  'downloadFile.startButton': 'Download starten',
  'downloadFile.emptyNameError': 'Geben Sie erst einen Dateinamen ein, bevor Sie den Download starten.',
  'downloadFile.startedStatus': 'Download für {0} gestartet.',
  'downloadFile.advancedTitle': 'Ein typisiertes Blob verwenden',
  'downloadFile.advancedDescription': 'Ein Blob behält seinen eigenen MIME-Typ, wenn er als Inhalt übergeben wird.',
  'downloadFile.apiSummary': 'Startet einen Browser-Download aus einer Zeichenfolge oder einem Blob.',
  'downloadFile.paramContent': 'Text oder Blob, der heruntergeladen werden soll.',
  'downloadFile.paramFileName': 'Nicht leerer vorgeschlagener Dateiname; der Browser kann ihn anpassen.',
  'downloadFile.paramMimeType': 'MIME-Typ für Zeichenfolgeninhalte; bei einem Blob ignoriert.',
  'downloadFile.returnsDesc': 'Kein Rückgabewert; die Funktion bestätigt keine gespeicherte Datei.',

  'standardValidators.example1': 'Beispiel 1: Grundlegende Verwendung',
  'standardValidators.example2': 'Beispiel 2: Erweiterte Verwendung',
  'standardValidators.statusValid': 'Das Formular ist gültig.',
  'standardValidators.statusInvalid': 'Das Formular enthält Validierungsfehler.',
  'standardValidators.statusDisabled': 'Das Formular ist deaktiviert.',
  'standardValidators.disableForm': 'Formular deaktivieren',
  'standardValidators.enableForm': 'Formular aktivieren',

  'integerValidator.overview':
    'integerValidator akzeptiert nur sichere ganze Zahlen in einem Formularsteuerelement. Zahlen und vorzeichenbehaftete Ganzzahl-Zeichenfolgen sind gültig; Dezimalzahlen, Exponentialschreibweise, Hexadezimaltext und Werte, die JavaScript sonst umwandeln würde, werden abgelehnt. Für Pflichtfelder mit Validators.required kombinieren.',
  'integerValidator.playgroundTitle': 'Replica-Anzahl prüfen',
  'integerValidator.playgroundDescription':
    'Geben Sie eine ganze Zahl ein, korrigieren Sie einen ungültigen Wert und leeren Sie dann das Feld.',
  'integerValidator.firstLabel': 'Replica-Anzahl',
  'integerValidator.firstError': 'Geben Sie eine ganze Zahl ein.',
  'integerValidator.example1Desc':
    'Binden Sie den Validator an ein typisiertes Reactive-Forms-Steuerelement und lesen Sie den Fehler invalidInteger aus.',
  'integerValidator.example2Desc':
    'Kombinieren Sie den Validator mit required- und min-Regeln für ein realistisches Bereitstellungsformular.',
  'integerValidator.summary':
    'Erzeugt eine ValidatorFn, die sichere ganze Zahlen oder vorzeichenbehaftete Ganzzahl-Zeichenfolgen akzeptiert.',
  'integerValidator.returns':
    'Eine ValidatorFn, die für einen Nicht-Ganzzahlwert den Fehler invalidInteger zurückgibt, sonst null für gültige oder leere Werte.',

  'jsonValidator.overview':
    'jsonValidator prüft, ob ein Formularsteuerelement syntaktisch gültigen JSON-Text enthält. Objekte, Arrays und JSON-Primitive werden akzeptiert; die Schemaprüfung bleibt eine eigene Aufgabe der Anwendung. Leere Werte sind gültig, sofern Validators.required nicht ergänzt wird.',
  'jsonValidator.playgroundTitle': 'JSON-Nutzlast prüfen',
  'jsonValidator.playgroundDescription':
    'Fügen Sie gültiges JSON ein, erzeugen Sie einen Syntaxfehler und leeren Sie dann das Feld.',
  'jsonValidator.firstLabel': 'JSON-Nutzlast',
  'jsonValidator.firstError': 'Geben Sie gültigen JSON-Text ein.',
  'jsonValidator.example1Desc': 'Binden Sie den Validator an ein Textfeld und zeigen Sie den Fehler invalidJson an.',
  'jsonValidator.example2Desc': 'Akzeptieren Sie jeden JSON-Werttyp und ergänzen Sie bei Bedarf eine Formprüfung.',
  'jsonValidator.summary':
    'Erzeugt eine ValidatorFn, die eine Zeichenfolge mit JSON.parse analysiert und Syntaxfehler meldet.',
  'jsonValidator.returns':
    'Eine ValidatorFn, die für fehlerhaften Text oder Nicht-Zeichenfolgen den Fehler invalidJson zurückgibt, sonst null.',

  'fileExtensionValidator.overview':
    'fileExtensionValidator prüft, ob jeder ausgewählte Dateiname mit einer erlaubten Endung abschließt. Es akzeptiert ein FileList, ein Array von Dateien, eine einzelne Datei oder eine Dateinamen-Zeichenfolge und vergleicht Endungen ohne Beachtung der Groß- und Kleinschreibung.',
  'fileExtensionValidator.playgroundTitle': 'Einen Upload prüfen',
  'fileExtensionValidator.playgroundDescription':
    'Geben Sie .png- und .jpg-Dateien ein oder wählen Sie diese aus und versuchen Sie dann eine andere Endung.',
  'fileExtensionValidator.firstLabel': 'Dateiname',
  'fileExtensionValidator.secondLabel': 'Dateien auswählen',
  'fileExtensionValidator.firstError': 'Verwenden Sie eine .png- oder .jpg-Datei.',
  'fileExtensionValidator.example1Desc':
    'Prüfen Sie eine Dateinamen-Zeichenfolge und lesen Sie den Fehler invalidFileExtension aus.',
  'fileExtensionValidator.example2Desc':
    'Prüfen Sie ein echtes FileList und erlauben Sie zusammengesetzte Endungen wie .tar.gz.',
  'fileExtensionValidator.summary':
    'Erzeugt eine ValidatorFn, die Dateinamen gegen eine Liste erlaubter Endungen prüft.',
  'fileExtensionValidator.paramFirst': 'Eine Endung oder eine Liste von Endungen; ein führender Punkt ist optional.',
  'fileExtensionValidator.returns':
    'Eine ValidatorFn, die den Fehler invalidFileExtension zurückgibt, wenn eine Datei nicht passt, sonst null.',

  'sameValueValidator.overview':
    'sameValueValidator ist ein reiner Gruppenvalidator, der prüft, ob zwei Steuerelemente denselben Wert enthalten. Der Fehler gehört zur Gruppe, sodass required- und minlength-Fehler der untergeordneten Steuerelemente erhalten bleiben.',
  'sameValueValidator.playgroundTitle': 'Eine Passwortbestätigung prüfen',
  'sameValueValidator.playgroundDescription':
    'Geben Sie übereinstimmende Passwörter ein, ändern Sie eines und leeren Sie dann die Felder.',
  'sameValueValidator.firstLabel': 'Passwort',
  'sameValueValidator.secondLabel': 'Passwort bestätigen',
  'sameValueValidator.groupError': 'Die beiden Passwörter stimmen nicht überein.',
  'sameValueValidator.example1Desc':
    'Binden Sie den Validator an eine FormGroup und lesen Sie valuesMismatch von der Gruppe.',
  'sameValueValidator.example2Desc': 'Verwenden Sie eigene Steuerelementnamen für ein PIN-Bestätigungsformular.',
  'sameValueValidator.summary':
    'Erzeugt eine ValidatorFn für eine FormGroup, die zwei Werte mit strikter Gleichheit vergleicht.',
  'sameValueValidator.paramFirst': 'Name des ersten Steuerelements, dessen Wert verglichen wird.',
  'sameValueValidator.paramSecond': 'Name des zweiten Steuerelements, dessen Wert verglichen wird.',
  'sameValueValidator.returns':
    'Eine ValidatorFn, die bei abweichenden nicht-leeren Werten den Fehler valuesMismatch auf der Gruppe zurückgibt, sonst null.',
  'sameValueValidator.minLengthError': 'Verwenden Sie mindestens 8 Zeichen.',
  'nav.upload': 'Dateien hochladen',
  'uploadDemo.s3.title': 'S3-Objekte hochladen',
  'uploadDemo.s3.note':
    'Simulierter S3-Proxy: Dateien, Bucket und Präfix wählen, dann hochladen. SHA-256 und Überschreibschutz verwenden echte Anfrageheader. Derselbe Schlüssel löst beim zweiten Upload HTTP 412 aus.',
  'uploadDemo.s3.bucket': 'Bucket',
  'uploadDemo.s3.prefix': 'Präfix des Objektschlüssels',
  'uploadDemo.s3.overwrite': 'Vorhandene Objekte überschreiben',
  'uploadDemo.s3.completed': 'Ziele abgeschlossener Objektuploads',
  'uploadDemo.s3.limits':
    'Ein PUT pro Datei, eine Datei nach der anderen. Maximal 16 MiB pro Datei, da der Hash die gesamte Datei in den Speicher liest. Kein Multipart, keine Ordnerhierarchie und keine Fortsetzung nach dem Neuladen.',
  'uploadDemo.title': 'Dateien hochladen',
  'uploadDemo.confirmFirst': 'Manuelle Vorbereitung (erweitert)',
  'uploadDemo.confirmFirstNote':
    'Verwenden Sie die manuelle Vorbereitung nur, wenn vor dem Upload ein Ziel erforderlich ist.',
  'uploadDemo.modalUpload': 'In einem Dialog hochladen',
  'uploadDemo.confirmTitle': 'Dateien für den Upload bestätigen',
  'uploadDemo.confirmInfo': 'Wählen Sie zuerst das Ziel für die vorbereiteten Uploads.',
  'uploadDemo.confirmCancel': 'Abbrechen',
  'uploadDemo.confirmUpload': 'Hochladen',
  'uploadDemo.modalNote':
    'Wählen Sie hier Dateien aus, prüfen Sie diese und bestätigen Sie. Der Dialog schließt, bevor der Hintergrund-Upload beginnt.',
  'uploadDemo.confirmHtml': 'Inline-Seite: Auswählen → Bestätigen → Hochladen',
  'uploadDemo.intro': 'Wählen Sie Pakete aus und verfolgen Sie den Fortschritt, ohne die Seite zu verlassen.',
  'uploadDemo.basic': 'Einfache Auswahl',
  'uploadDemo.composition': 'Kombination mit Abfrage- und Änderungsfunktionen',
  'uploadDemo.registered': 'Registrierte Pakete',
  'uploadDemo.completionNote':
    'Warten Sie auf completion(id), registrieren Sie Metadaten und lassen Sie die aktive Abfrage aktualisieren.',
  'uploadDemo.httpClientAdapter': 'HttpClient-Adapter mit Fortschritt',
  'uploadDemo.httpClientNote':
    'Fortschrittsereignisse dem Adapter-Callback zuordnen und AbortSignal mit unsubscribe verbinden.',
  'uploadDemo.configuration': 'Konfigurationseingaben',
  'uploadDemo.failure': 'Fehlerbehandlung und Wiederholung',
  'uploadDemo.failureNote':
    'failing.zip verwirft seinen ersten Chunk mit einem wiederholbaren Fehler; wiederholen Sie ihn über das Panel oder die Fußzeile.',
  'uploadDemo.panelTab': 'Fenstersteuerung des Panels',
  'uploadDemo.panelNote':
    'Minimieren zeigt die kompakte Upload-Leiste. Wählen Sie die Leiste aus, um sie aufzuklappen. Alle abbrechen stoppt aktive Uploads. Schließen entfernt die Einträge, wenn die Uploads beendet sind.',
  'uploadDemo.addDemoFiles': 'Beispieldateien hinzufügen',
  'uploadDemo.forms': 'Formularintegration',
  'uploadDemo.formsNote':
    'Der Steuerungswert ist readonly File[]; Reset löscht den Wert und seine Warteschlangenelemente.',
  'uploadDemo.reset': 'Zurücksetzen',
  'uploadDemo.selectedFiles': 'Ausgewählte Dateien',
  'uploadDemo.transfer': 'Übertragen und registrieren',
  'uploadDemo.cancelled': 'Abgebrochene Uploads',
  'uploadDemo.api.pollIntervalMs': 'Intervall zwischen optionalen Statusabfragen, mindestens 1000 ms.',
  'uploadDemo.api.adapter': 'Transport für Initiate, Chunk, Combine und Cancel.',
  'uploadDemo.api.accept': 'Erlaubte Dateiendungen oder MIME-Muster.',
  'uploadDemo.api.maxSize': 'Maximale Dateigröße in MiB.',
  'uploadDemo.api.maxFiles': 'Maximale Dateien pro Auswahl; 0 bedeutet unbegrenzt.',
  'uploadDemo.api.chunkSize': 'Bytes pro Chunk.',
  'uploadDemo.api.concurrency': 'Gleichzeitige Chunks pro Datei, 1 bis 4.',
  'uploadDemo.api.multiple': 'Mehr als eine Datei pro Auswahl erlauben.',
  'uploadDemo.api.autoRetry': 'Wiederholbare Chunk-Fehler automatisch wiederholen.',
  'uploadDemo.api.autoEnqueue':
    'Falsch validiert die Auswahl und gibt nur filesChange aus; der Aufrufer reiht nach der Bestätigung ein.',
  'uploadDemo.apiCalls': 'Simulierte API-Aufrufe (DELETE beim Abbrechen)',
  'uploadDemo.api.maxRetries': 'Automatische Wiederholungen für wiederholbare Chunk-Fehler.',
  'uploadDemo.api.controlId': 'Kennung der nativen Dateieingabe.',
  'uploadDemo.api.disabled': 'Auswahl deaktivieren und laufende Elemente abbrechen.',
  'uploadDemo.api.filesChange': 'Ausgewählte Dateien nach der Validierung.',
  'uploadDemo.api.validationErrors': 'Abgelehnte Dateien und lokalisierte Gründe.',
  'uploadDemo.api.uploadComplete': 'Elemente mit erfolgreichem Abschluss.',
  'uploadDemo.api.uploadError': 'Elemente mit Fehlerabschluss.',
  'uploadDemo.api.uploadCancelled': 'Elemente mit Abbruchabschluss.',
  'uploadDemo.api.clear': 'Ausgewählte Dateien und ihre Warteschlangeneinträge entfernen.',
  'uploadDemo.api.clearValidationErrors': 'Liste der Validierungsfehler schließen.',
  'uploadDemo.api.writeValue': 'ControlValueAccessor-Schreibvorgang; ersetzt die aktuelle Auswahl.',
  'uploadDemo.api.setDisabledState': 'ControlValueAccessor-Status „deaktiviert“; bricht laufende Elemente ab.',
};
