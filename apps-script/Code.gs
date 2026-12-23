/**
 * Ερωτηματολόγιο φορέων · Διατροπικός Εμπορευματικός Κόμβος Λάρισας
 *
 * Δέχεται τις απαντήσεις από την ιστοσελίδα (GitHub Pages) και τις γράφει στο Google Sheet
 * στο οποίο ανήκει: μία γραμμή ανά απάντηση στο φύλλο «Απαντήσεις», τα email χωριστά στο φύλλο
 * «Επαφές», χωρίς χρονοσφραγίδα και σε τυχαία θέση, ώστε να μη συνδέονται με τις απαντήσεις.
 *
 * Εγκατάσταση (μία φορά):
 *   1. Στο Google Sheet: Επεκτάσεις > Apps Script. Αντικαταστήστε το Code.gs με αυτό το αρχείο και αποθηκεύστε.
 *   2. Επιλέξτε τη συνάρτηση setup και πατήστε Εκτέλεση· δώστε εξουσιοδότηση.
 *   3. Ανάπτυξη > Νέα ανάπτυξη > Εφαρμογή ιστού. Εκτέλεση ως: Εγώ. Πρόσβαση: Οποιοσδήποτε.
 *   4. Αντιγράψτε τη διεύθυνση (τελειώνει σε /exec) στο config.js της ιστοσελίδας.
 *
 * Οι ερωτήσεις διαβάζονται αυτόματα από τη δημοσιευμένη σελίδα (PAGE_URLS). Όταν αλλάζει μια ερώτηση στο
 * index.html, δεν χρειάζεται αλλαγή εδώ ούτε νέα ανάπτυξη. Το σχήμα κατωτέρω χρησιμοποιείται μόνο αν η
 * σελίδα δεν είναι διαθέσιμη. Οι απαντήσεις γράφονται με βάση την επικεφαλίδα της στήλης· αν προστεθεί
 * ερώτηση, η στήλη της δημιουργείται στο τέλος του φύλλου.
 */

var SHEET_RESP = 'Απαντήσεις';
var SHEET_CONT = 'Επαφές';
var SHEET_CODE = 'Κωδικοποίηση';
var MAX_BODY = 30000;
var PAGE_URLS = [
  'https://stbouh-lab.github.io/Larisa-Hub-Survey/index.html',
  'https://raw.githubusercontent.com/stbouh-lab/Larisa-Hub-Survey/main/index.html'
];

var SCHEMA = {
 "version": "v3 · 23/12/2026",
 "sections": [
  {
   "id": "A",
   "title": "Ο φορέας σας",
   "station": "Ο φορέας",
   "lead": "Η ενότητα απευθύνεται σε όλους τους συμμετέχοντες.",
   "questions": [
    {
     "id": "A1",
     "type": "single",
     "required": true,
     "text": "Ποια κατηγορία περιγράφει καλύτερα τον φορέα ή την επιχείρησή σας;",
     "hint": "(μία απάντηση)",
     "options": [
      "Παραγωγός / φορτωτής",
      "Βιομηχανία / μεταποίηση",
      "Αγροδιατροφική επιχείρηση / συνεταιρισμός",
      "Logistics / 3PL / 4PL",
      "Freight forwarding / τελωνειακές υπηρεσίες",
      "Οδικές μεταφορές",
      "Σιδηροδρομικές μεταφορές",
      "Λιμένας / θαλάσσιες υποδομές",
      "Επιμελητήριο / σύνδεσμος επιχειρήσεων",
      "Πανεπιστήμιο / έρευνα",
      "Δημόσιος φορέας / αυτοδιοίκηση",
      "Άλλη κατηγορία"
     ],
     "other": "Άλλη κατηγορία"
    },
    {
     "id": "A2",
     "type": "single",
     "required": true,
     "text": "Σε ποια Περιφερειακή Ενότητα βρίσκεται η κύρια εγκατάσταση του φορέα σας;",
     "hint": "(μία απάντηση· για πανεπιστήμια και δημόσιους φορείς, η έδρα του φορέα ή του τμήματος)",
     "options": [
      "Π.Ε. Λάρισας",
      "Π.Ε. Μαγνησίας",
      "Π.Ε. Τρικάλων",
      "Π.Ε. Καρδίτσας",
      "Π.Ε. Σποράδων",
      "Εκτός Θεσσαλίας"
     ]
    },
    {
     "id": "A3",
     "type": "single",
     "required": true,
     "when": {
      "q": "A1",
      "notin": [
       "Επιμελητήριο / σύνδεσμος επιχειρήσεων",
       "Πανεπιστήμιο / έρευνα",
       "Δημόσιος φορέας / αυτοδιοίκηση"
      ]
     },
     "text": "Βρίσκεται η εγκατάσταση σε οργανωμένο υποδοχέα;",
     "hint": "(μία απάντηση)",
     "options": [
      "ΒΙΠΕ Λάρισας",
      "Α΄ ΒΙΠΕ Βόλου",
      "Β΄ ΒΙΠΕ Βόλου",
      "ΒΙΠΕ Βελεστίνου",
      "Άλλη ΒΙΠΕ, ΒΙΟΠΑ ή επιχειρηματικό πάρκο",
      "Όχι, εκτός οργανωμένου υποδοχέα"
     ],
     "other": "Άλλη ΒΙΠΕ, ΒΙΟΠΑ ή επιχειρηματικό πάρκο",
     "otherHint": "Ποιος υποδοχέας;"
    },
    {
     "id": "A4",
     "type": "single",
     "required": true,
     "text": "Αποστέλλει, παραλαμβάνει ή μεταφέρει ο φορέας σας εμπορευματικό φορτίο, για δικό του λογαριασμό ή για λογαριασμό πελατών;",
     "hint": "(μία απάντηση· με «Ναι» ακολουθούν 14 ερωτήσεις για το φορτίο σας)",
     "options": [
      "Ναι",
      "Όχι"
     ]
    }
   ]
  },
  {
   "id": "B",
   "title": "Το φορτίο σας",
   "station": "Το φορτίο",
   "when": {
    "q": "A4",
    "eq": "Ναι"
   },
   "lead": "Οι απαντήσεις αφορούν το σύνολο των αποστολών και των παραλαβών του φορέα σας, ή το φορτίο που μεταφέρετε για λογαριασμό πελατών.",
   "questions": [
    {
     "id": "B1",
     "type": "multi",
     "max": 3,
     "required": true,
     "text": "Ποιες κατηγορίες φορτίου αποστέλλετε, παραλαμβάνετε ή μεταφέρετε;",
     "hint": "(έως 3 απαντήσεις)",
     "options": [
      "Βαμβάκι, δημητριακά και λοιπά χύδην αγροτικά προϊόντα",
      "Λοιπά αγροτικά προϊόντα",
      "Τρόφιμα και ποτά",
      "Προϊόντα που απαιτούν ψύξη",
      "Βιομηχανικά προϊόντα και πρώτες ύλες",
      "Δομικά υλικά, ορυκτά και μέταλλα",
      "Ξυλεία και προϊόντα ξύλου",
      "Γενικό φορτίο σε εμπορευματοκιβώτια",
      "Άλλη κατηγορία φορτίου"
     ],
     "other": "Άλλη κατηγορία φορτίου"
    },
    {
     "id": "B2",
     "type": "single",
     "required": true,
     "text": "Πόσους τόνους φορτίου αποστέλλει, παραλαμβάνει ή μεταφέρει ο φορέας σας ετησίως;",
     "hint": "(μία απάντηση· σύνολο αποστολών και παραλαβών, σε τόνους ανά έτος)",
     "options": [
      "Έως 1.000 τόνοι",
      "Πάνω από 1.000 και έως 5.000 τόνοι",
      "Πάνω από 5.000 και έως 20.000 τόνοι",
      "Πάνω από 20.000 και έως 100.000 τόνοι",
      "Πάνω από 100.000 τόνοι",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B3",
     "type": "single",
     "required": true,
     "text": "Πόσα εμπορευματοκιβώτια αποστέλλει, παραλαμβάνει ή μεταφέρει ο φορέας σας ετησίως;",
     "hint": "(μία απάντηση· κάθε εμπορευματοκιβώτιο μετρά μία φορά, ανεξαρτήτως μεγέθους)",
     "options": [
      "Κανένα",
      "1 έως 50",
      "51 έως 250",
      "251 έως 1.000",
      "Πάνω από 1.000",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B3s",
     "type": "single",
     "required": true,
     "sub": true,
     "when": {
      "q": "B3",
      "notin": [
       "Κανένα",
       "Δεν γνωρίζω"
      ]
     },
     "text": "Ποιο μέγεθος εμπορευματοκιβωτίου χρησιμοποιείτε κυρίως;",
     "hint": "(μία απάντηση)",
     "options": [
      "Κυρίως 20 ποδών",
      "Κυρίως 40 ποδών",
      "Και τα δύο μεγέθη"
     ]
    },
    {
     "id": "B4",
     "type": "multi",
     "max": 3,
     "required": true,
     "text": "Ποιοι είναι οι κύριοι προορισμοί ή οι κύριες προελεύσεις του φορτίου σας;",
     "hint": "(έως 3 απαντήσεις)",
     "options": [
      "Λιμένας Πειραιά",
      "Λιμένας Θεσσαλονίκης",
      "Λιμένας Βόλου",
      "Αττική, εκτός λιμένα",
      "Κεντρική Μακεδονία, εκτός λιμένα",
      "Θεσσαλία",
      "Βαλκάνια",
      "Κεντρική και Βόρεια Ευρώπη",
      "Άλλος προορισμός ή προέλευση"
     ],
     "other": "Άλλος προορισμός ή προέλευση"
    },
    {
     "id": "B5",
     "type": "single",
     "required": true,
     "text": "Ποιο ποσοστό του φορτίου σας, σε τόνους, μεταφέρεται σήμερα σιδηροδρομικώς;",
     "hint": "(μία απάντηση)",
     "options": [
      "Καθόλου (0%)",
      "Έως 10%",
      "Πάνω από 10% και έως 30%",
      "Πάνω από 30% και έως 50%",
      "Πάνω από 50%",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B6",
     "type": "single",
     "required": true,
     "text": "Ποιος αποφασίζει τον τρόπο μεταφοράς του φορτίου σας;",
     "hint": "(μία απάντηση)",
     "options": [
      "Ο φορέας μας",
      "Ο πελάτης ή ο προμηθευτής",
      "Ο μεταφορέας ή ο διαμεταφορέας (forwarder)",
      "Η ναυτιλιακή εταιρεία",
      "Διαφέρει ανά αποστολή"
     ]
    },
    {
     "id": "B7",
     "type": "matrix",
     "required": true,
     "text": "Πόσο σημαντικός είναι κάθε παράγοντας όταν επιλέγετε τρόπο μεταφοράς;",
     "hint": "(μία απάντηση ανά γραμμή· 1 = καθόλου σημαντικός, 5 = πολύ σημαντικός)",
     "rows": [
      "Κόστος πόρτα-πόρτα",
      "Αξιοπιστία (τήρηση του χρόνου παράδοσης)",
      "Συχνότητα δρομολογίων",
      "Χρόνος μεταφοράς",
      "Ευελιξία σε αλλαγές της τελευταίας στιγμής",
      "Ασφάλεια του φορτίου (ζημιές, απώλειες)",
      "Ψηφιακή παρακολούθηση του φορτίου",
      "Χαμηλότερες εκπομπές"
     ],
     "scale": 5
    },
    {
     "id": "B8",
     "type": "single",
     "required": true,
     "text": "Με την ίδια αξιοπιστία, πόσο χαμηλότερο πρέπει να είναι το κόστος πόρτα-πόρτα της σιδηροδρομικής λύσης μέσω του κόμβου της Λάρισας, σε σχέση με το οδικό, ώστε να μεταφέρετε μέρος του φορτίου σας σιδηροδρομικώς;",
     "hint": "(μία απάντηση· το κόστος πόρτα-πόρτα περιλαμβάνει και την οδική μεταφορά έως και από τους σταθμούς)",
     "options": [
      "Αρκεί το ίδιο κόστος",
      "Τουλάχιστον 10% χαμηλότερο",
      "Τουλάχιστον 20% χαμηλότερο",
      "Τουλάχιστον 30% χαμηλότερο",
      "Πάνω από 30% χαμηλότερο",
      "Δεν θα τη χρησιμοποιούσαμε σε καμία περίπτωση",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B9",
     "type": "single",
     "required": true,
     "text": "Ποια είναι η ελάχιστη συχνότητα δρομολογίων που θα χρειαζόταν ο φορέας σας;",
     "hint": "(μία απάντηση)",
     "options": [
      "1 δρομολόγιο την εβδομάδα",
      "2 έως 3 δρομολόγια την εβδομάδα",
      "Καθημερινό δρομολόγιο",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B10",
     "type": "single",
     "required": true,
     "text": "Ποιος είναι ο μέγιστος αποδεκτός χρόνος οδικής μεταφοράς από την εγκατάστασή σας έως τον κόμβο;",
     "hint": "(μία απάντηση)",
     "options": [
      "Έως 15 λεπτά",
      "Πάνω από 15 και έως 30 λεπτά",
      "Πάνω από 30 και έως 60 λεπτά",
      "Πάνω από 60 λεπτά",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B11",
     "type": "matrix",
     "required": true,
     "text": "Ποιες υπηρεσίες εντός του κέντρου θα χρησιμοποιούσε ο φορέας σας;",
     "hint": "(μία απάντηση ανά γραμμή)",
     "rows": [
      "Μεταφόρτωση εμπορευματοκιβωτίων μεταξύ φορτηγού και τρένου",
      "Προσωρινή αποθήκευση εμπορευματοκιβωτίων",
      "Αποθήκη κενών εμπορευματοκιβωτίων",
      "Αποθήκευση εμπορευμάτων και cross-docking",
      "Σημεία ρεύματος για ψυχόμενα εμπορευματοκιβώτια",
      "Ομαδοποίηση φορτίων μικρών επιχειρήσεων (LCL)",
      "Εκτελωνισμός στον κόμβο",
      "Ζύγιση (γεφυροπλάστιγγα)",
      "Συλλογή και διανομή με φορτηγό",
      "Ψηφιακή πλατφόρμα κρατήσεων και παρακολούθησης"
     ],
     "cols": [
      "Από την πρώτη φάση",
      "Αργότερα",
      "Δεν μας αφορά"
     ]
    },
    {
     "id": "B12",
     "type": "single",
     "required": true,
     "text": "Αν στον κόμβο μπορούσαν να φορτώνονται στο τρένο φορτηγά ή ημιρυμουλκούμενα, θα χρησιμοποιούσατε αυτή τη λύση;",
     "hint": "(μία απάντηση· ημιρυμουλκούμενο είναι το τμήμα της νταλίκας που φέρει το φορτίο)",
     "options": [
      "Ναι, μόνο το ημιρυμουλκούμενο, χωρίς τράκτορα και οδηγό",
      "Ναι, ολόκληρο το φορτηγό, με τον οδηγό",
      "Ναι, και τις δύο λύσεις",
      "Όχι",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B13",
     "type": "single",
     "required": true,
     "text": "Ποιο ποσοστό του φορτίου σας, σε τόνους, θα μπορούσε να μεταφέρεται μέσω του κόμβου, εφόσον ικανοποιηθούν οι όροι που δηλώσατε;",
     "hint": "(μία απάντηση)",
     "options": [
      "Καθόλου (0%)",
      "Έως 10%",
      "Πάνω από 10% και έως 25%",
      "Πάνω από 25% και έως 50%",
      "Πάνω από 50%",
      "Δεν γνωρίζω"
     ]
    },
    {
     "id": "B14",
     "type": "single",
     "required": true,
     "text": "Θα εξετάζατε να δεσμεύσετε όγκο φορτίου, με επιστολή πρόθεσης ή σύμβαση, για ένα πιλοτικό εβδομαδιαίο δρομολόγιο;",
     "hint": "(μία απάντηση)",
     "options": [
      "Ναι",
      "Ίσως, με περισσότερα στοιχεία για κόστος και χρόνους",
      "Όχι"
     ]
    }
   ]
  },
  {
   "id": "C",
   "title": "Ο κόμβος και τα επόμενα βήματα",
   "station": "Επόμενα βήματα",
   "lead": "Η ενότητα απευθύνεται σε όλους τους συμμετέχοντες και περιλαμβάνει 4 ερωτήσεις.",
   "questions": [
    {
     "id": "C1",
     "type": "multi",
     "max": 3,
     "required": true,
     "text": "Ποια θεωρείτε τα κυριότερα εμπόδια για τη χρήση του σιδηροδρόμου στις εμπορευματικές μεταφορές της Θεσσαλίας;",
     "hint": "(έως 3 απαντήσεις)",
     "options": [
      "Υψηλό κόστος",
      "Χαμηλή αξιοπιστία και καθυστερήσεις",
      "Λίγα ή καθόλου δρομολόγια",
      "Κόστος της οδικής μεταφοράς έως και από τον σταθμό",
      "Ανεπαρκής όγκος φορτίου για πλήρη συρμό",
      "Έλλειψη σιδηροδρομικής σύνδεσης λιμένων και ΒΙΠΕ",
      "Διακοπές της γραμμής από ακραία καιρικά φαινόμενα",
      "Γραφειοκρατία και διαδικασίες",
      "Έλλειψη πληροφόρησης για τις διαθέσιμες υπηρεσίες",
      "Άλλο εμπόδιο"
     ],
     "other": "Άλλο εμπόδιο"
    },
    {
     "id": "C2",
     "type": "multi",
     "required": true,
     "exclusive": "Καμία στο παρόν στάδιο",
     "text": "Με ποιον τρόπο θα μπορούσε να συμβάλει ο φορέας σας στη συνέχεια του έργου;",
     "hint": "(όσες απαντήσεις ισχύουν)",
     "options": [
      "Παροχή ανώνυμων στοιχείων φορτίου",
      "Συμμετοχή σε πιλοτικό δρομολόγιο",
      "Συμμετοχή σε σχήμα συνεργασίας φορέων",
      "Συμμετοχή σε συνάντηση εργασίας",
      "Επιστημονική ή τεχνική συνεργασία",
      "Καμία στο παρόν στάδιο"
     ]
    },
    {
     "id": "C3",
     "type": "text",
     "required": false,
     "text": "Σχόλια ή προτάσεις",
     "hint": "(προαιρετικό)"
    },
    {
     "id": "C4",
     "type": "email",
     "required": false,
     "text": "Email επικοινωνίας",
     "hint": "(προαιρετικό· αποθηκεύεται χωριστά από τις απαντήσεις σας και δεν συνδέεται με αυτές)",
     "consent": "Συμφωνώ να επικοινωνήσει μαζί μου η ερευνητική ομάδα για τη συνέχεια του έργου."
    }
   ]
  }
 ]
};

/** Άνοιγμα της διεύθυνσης σε φυλλομετρητή: έλεγχος ότι η εφαρμογή λειτουργεί. */
function doGet() {
  var live = pageSchemas_(true);
  return reply_({ ok: true, service: 'larisa-hub-survey', version: (live[0] || SCHEMA).version, source: live.length ? 'page' : 'embedded', code: 3 });
}

/**
 * Τα σχήματα της δημοσιευμένης σελίδας, από τη μνήμη (5 λεπτά) ή με νέα ανάγνωση (fresh).
 * Οι νέες αναγνώσεις γίνονται το πολύ μία φορά ανά 20 δευτερόλεπτα.
 */
function pageSchemas_(fresh) {
  var cache = CacheService.getScriptCache();
  var hit = null;
  try { hit = JSON.parse(cache.get('schemas') || 'null'); } catch (e) {}
  if (hit && (!fresh || cache.get('recent'))) return hit;
  var out = [];
  PAGE_URLS.forEach(function (u) {
    try {
      var r = UrlFetchApp.fetch(u, { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) return;
      var m = r.getContentText('UTF-8').match(/<script type="application\/json" id="schema">([\s\S]*?)<\/script>/);
      var s = m && JSON.parse(m[1]);
      if (!s || !s.version || !Array.isArray(s.sections) || !s.sections.length) return;
      if (!out.some(function (o) { return o.version === s.version; })) out.push(s);
    } catch (e) {}
  });
  if (!out.length) return hit || [];
  try { cache.put('schemas', JSON.stringify(out), 300); cache.put('recent', '1', 20); } catch (e) {}
  return out;
}

/** Ελέγχει την απάντηση με την έκδοση που είδε ο συμμετέχων και, αν δεν βρεθεί, με τις διαθέσιμες. */
function match_(a, ver) {
  var first = null;
  for (var k = 0; k < 2; k++) {
    var list = pageSchemas_(k === 1).concat([SCHEMA]);
    var same = list.filter(function (s) { return s.version === ver; });
    if (ver && !same.length && k === 0) continue;
    var use = same.length ? same : list;
    for (var i = 0; i < use.length; i++) {
      var v = validate_(a, use[i]);
      if (!v.error) { v.schema = use[i]; return v; }
      if (!first) first = v;
    }
  }
  return first;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = (e && e.postData && e.postData.contents) || '';
    if (body.length > MAX_BODY) return reply_({ ok: false, error: 'Η υποβολή είναι υπερβολικά μεγάλη.' });
    var d;
    try { d = JSON.parse(body); } catch (err) { return reply_({ ok: false, error: 'Μη έγκυρη υποβολή.' }); }
    if (!d || d.v !== 1 || !/^[a-z0-9]{8,24}$/.test(String(d.rid || '')) || !d.data || typeof d.data !== 'object') {
      return reply_({ ok: false, error: 'Μη έγκυρη υποβολή.' });
    }
    var a = d.data;
    if (a.hp) return reply_({ ok: true });                 // παγίδα για αυτόματες υποβολές

    var v = match_(a, String(d.ver || ''));
    if (v.error) return reply_({ ok: false, error: v.error });

    lock.waitLock(20000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss.getSheetByName(SHEET_RESP) || !ss.getSheetByName(SHEET_CONT)) setup();
    var resp = ss.getSheetByName(SHEET_RESP);
    var pos_ = place_(resp, columns_(v.schema));
    var ridCol = pos_.at.rid + 1;
    if (resp.getLastRow() > 1) {
      var ids = resp.getRange(2, ridCol, resp.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === d.rid) return reply_({ ok: true, duplicate: true });
    }
    var row = v.row;
    row.ts = new Date();
    row.rid = d.rid;
    var line = [];
    for (var c = 0; c < pos_.width; c++) line.push('');
    Object.keys(pos_.at).forEach(function (k) { if (row[k] !== undefined) line[pos_.at[k]] = row[k]; });
    resp.appendRow(line);
    try {
      var props = PropertiesService.getScriptProperties();
      if (props.getProperty('codebook') !== v.schema.version) { codebook_(ss, v.schema); props.setProperty('codebook', v.schema.version); }
    } catch (e3) {}

    if (v.email) {
      var cont = ss.getSheetByName(SHEET_CONT);
      var n = cont.getLastRow();
      var pos = 2 + Math.floor(Math.random() * Math.max(1, n));
      if (n < 2 || pos > n) cont.appendRow([v.email, 'Ναι']);
      else { cont.insertRowBefore(pos); cont.getRange(pos, 1, 1, 2).setValues([[v.email, 'Ναι']]); }
    }
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: 'Σφάλμα του διακομιστή. Δοκιμάστε ξανά σε λίγο.' });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

/** Ελέγχει την απάντηση έναντι του σχήματος· επιστρέφει {row, email} ή {error}. */
function validate_(a, S) {
  var row = { ver: S.version, dur: Math.max(0, Math.min(86400, parseInt(a.dur, 10) || 0)) };
  var email = '';
  try {
    S.sections.forEach(function (s) {
      s.questions.forEach(function (q) {
        if (!visible_(s.when, a) || !visible_(q.when, a)) return;        // μη εφαρμόσιμη: κενό κελί
        var x = a[q.id];
        var bad = function () { throw new Error('Μη έγκυρη απάντηση στην ερώτηση ' + q.id + '.'); };
        if (q.type === 'single') {
          if (!x) { if (q.required) bad(); return; }
          if (q.options.indexOf(x) === -1) bad();
          row[q.id] = x;
          if (q.other) {
            row[q.id + '_other'] = x === q.other ? clean_(a[q.id + '_other'], 200) : '';
            if (x === q.other && !row[q.id + '_other']) bad();
          }
        } else if (q.type === 'multi') {
          if (!Array.isArray(x) || !x.length) { if (q.required) bad(); return; }
          var u = x.filter(function (y, i) { return x.indexOf(y) === i; });
          if (u.some(function (y) { return q.options.indexOf(y) === -1; })) bad();
          if (q.max && u.length > q.max) bad();
          if (q.exclusive && u.indexOf(q.exclusive) !== -1 && u.length > 1) bad();
          row[q.id] = q.options.filter(function (o) { return u.indexOf(o) !== -1; }).join('; ');
          if (q.other) {
            row[q.id + '_other'] = u.indexOf(q.other) !== -1 ? clean_(a[q.id + '_other'], 200) : '';
            if (u.indexOf(q.other) !== -1 && !row[q.id + '_other']) bad();
          }
        } else if (q.type === 'matrix') {
          if (!Array.isArray(x) || x.length !== q.rows.length) { if (q.required) bad(); return; }
          x.forEach(function (y, i) {
            if (q.cols) { if (q.cols.indexOf(y) === -1) bad(); row[q.id + '.' + (i + 1)] = y; }
            else { var k = parseInt(y, 10); if (!(k >= 1 && k <= q.scale)) bad(); row[q.id + '.' + (i + 1)] = k; }
          });
        } else if (q.type === 'text') {
          row[q.id] = clean_(x, 2000);
        } else if (q.type === 'email') {
          var m = String(x || '').trim();
          if (!m) return;
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) || m.length > 200) throw new Error('Ελέγξτε τη διεύθυνση email.');
          if (a[q.id + '_consent'] !== true) throw new Error('Για να κρατήσουμε το email σας χρειάζεται η συγκατάθεσή σας.');
          email = clean_(m, 200);
        }
      });
    });
  } catch (err) {
    return { error: String(err.message || err) };
  }
  return { row: row, email: email };
}

/** Οι στήλες του φύλλου «Απαντήσεις»: [κλειδί, επικεφαλίδα]. */
function columns_(S) {
  var cols = [['ts', 'Χρονοσφραγίδα'], ['rid', 'Κωδικός υποβολής'], ['ver', 'Έκδοση'], ['dur', 'Διάρκεια (δευτ.)']];
  S.sections.forEach(function (s) {
    s.questions.forEach(function (q) {
      if (q.type === 'email') return;
      if (q.type === 'matrix') { q.rows.forEach(function (r, i) { cols.push([q.id + '.' + (i + 1), q.id + '.' + (i + 1) + ' ' + r]); }); return; }
      cols.push([q.id, q.id]);
      if (q.other) cols.push([q.id + '_other', q.id + ' · άλλο']);
    });
  });
  return cols;
}

/** Η θέση κάθε στήλης στο φύλλο, από την επικεφαλίδα της· όποια λείπει προστίθεται στο τέλος. */
function place_(resp, cols) {
  var width = resp.getLastColumn();
  var head = resp.getRange(1, 1, 1, width).getValues()[0].map(function (h) { return String(h).trim(); });
  var at = {};
  cols.forEach(function (c) {
    var i = head.indexOf(c[1]);
    if (i === -1) {
      head.push(c[1]);
      i = head.length - 1;
      if (resp.getMaxColumns() < head.length) resp.insertColumnAfter(resp.getMaxColumns());
      resp.getRange(1, i + 1).setValue(c[1]).setFontWeight('bold').setWrap(true);
    }
    at[c[0]] = i;
  });
  return { at: at, width: head.length };
}

/** Δημιουργεί τα φύλλα και τις επικεφαλίδες. Εκτελείται μία φορά, πριν από την πρώτη απάντηση. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var S = pageSchemas_(true)[0] || SCHEMA;
  var cols = columns_(S);
  var resp = ss.getSheetByName(SHEET_RESP) || ss.insertSheet(SHEET_RESP);
  if (resp.getLastRow() > 1) throw new Error('Το φύλλο «Απαντήσεις» έχει ήδη απαντήσεις· το setup δεν εκτελείται ξανά.');
  resp.clear();
  resp.getRange(1, 1, 1, cols.length).setValues([cols.map(function (c) { return c[1]; })]).setFontWeight('bold').setWrap(true);
  resp.setFrozenRows(1);

  var cont = ss.getSheetByName(SHEET_CONT) || ss.insertSheet(SHEET_CONT);
  if (cont.getLastRow() <= 1) {
    cont.clear();
    cont.getRange(1, 1, 1, 2).setValues([['Email', 'Συγκατάθεση']]).setFontWeight('bold');
    cont.setFrozenRows(1);
  }

  codebook_(ss, S);
  PropertiesService.getScriptProperties().setProperty('codebook', S.version);
  var def = ss.getSheetByName('Sheet1') || ss.getSheetByName('Φύλλο1');
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);
}

/** Γράφει το φύλλο «Κωδικοποίηση» για το σχήμα S. */
function codebook_(ss, S) {
  var code = ss.getSheetByName(SHEET_CODE) || ss.insertSheet(SHEET_CODE);
  code.clear();
  var rows = [['Κωδικός', 'Ενότητα', 'Ερώτηση', 'Τύπος', 'Επιλογές ή γραμμές', 'Υποχρεωτική', 'Εμφανίζεται όταν']];
  S.sections.forEach(function (s) {
    s.questions.forEach(function (q) {
      var when = [s.when, q.when].filter(Boolean).map(function (w) {
        return w.eq !== undefined ? w.q + ' = ' + w.eq : w.q + ' εκτός από ' + w.notin.join(', ');
      }).join(' και ');
      var opts = (q.options || q.rows || []).join(' | ');
      if (q.type === 'matrix') opts += q.cols ? ' · στήλες: ' + q.cols.join(' | ') : ' · κλίμακα 1–' + q.scale;
      rows.push([q.id, s.id + '. ' + s.title, q.text, q.type + (q.max ? ' (έως ' + q.max + ')' : ''), opts, q.required ? 'Ναι' : 'Όχι', when]);
    });
  });
  rows.push(['', '', 'Έκδοση ερωτηματολογίου: ' + S.version, '', '', '', '']);
  code.getRange(1, 1, rows.length, rows[0].length).setValues(rows).setWrap(true).setVerticalAlignment('top');
  code.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
  code.setFrozenRows(1);
}

function visible_(w, a) {
  if (!w) return true;
  if (w.eq !== undefined) return a[w.q] === w.eq;
  return a[w.q] !== undefined && a[w.q] !== '' && w.notin.indexOf(a[w.q]) === -1;
}

/** Κείμενο προς το φύλλο: χωρίς χαρακτήρες ελέγχου, με όριο μήκους, χωρίς να διαβάζεται ως τύπος. */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
