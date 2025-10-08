const WORD_LIST = [
    "roset", "roste", "rotth", "roumi", "rover", "rowan", "rowel", "rowen", 
    "rubin", "ruchy", "ruddy", "rufus", "rugby", "ruing", "rumor", "runon",
    "rupee", "rural", "rusty", "ryder", "rykes", "ryots", "sabre", "sacks",
    "sadhu", "sadly", "safer", "sagas", "sahib", "sails", "saint", "saith",
    "sakes", "salad", "sales", "salon", "salsa", "salts", "salty", "salve",
    "salvo", "samba", "sands", "sandy", "saner", "sappy", "sarah", "saran",
    "sarge", "saris", "sassy", "sated", "satin", "satyr", "sauce", "saucy",
    "sauna", "saute", "saved", "saver", "savor", "savoy", "savvy", "sawed",
    "rosefi", "rosenh", "roubid", "rousta", "routel", "rowall", "rowayt", 
    "rowenn", "rubalc", "rubine", "rubrip", "ruchir", "rudlan", "ruffle", 
    "rugged", "ruhuna", "rumpel", "ruodil", "rupley", "russko", "ruzant", 
    "ryckae", "ryneve", "ryskam", "sabaht", "sabbag", "sabani", "sabari", 
    "sabini", "saboor", "sabula", "sacred", "sadden", "saddle", "sadism", 
    "safari", "safest", "safety", "sagest", "sailed", "sailor", "saints", 
    "salaam", "salads", "salary", "salina", "saliva", "salmon", "salome", 
    "salons", "salted", "salute", "salved", "salver", "samara", "sambas", 
    "samosa", "samurai", "sancta", "sandal", "sanded", "sandhi", "sanely", 
    "sanest", "sanity", "sansar", "sapota", "sapped", "sapper", "sarape", 
    "sarees", "sarges", "sarins", "sarsen", "sartor", "sashay", "sasins", 
    "sateen", "satiny", "satire", "satori", "satyrs", "sauced", "saucer", 
    "sauces", "saunas", "sauted", "savage", "savant", "savers", "savine", 
    "saving", "savior", "savors", "savory", "sawing", "sawyer", "sayers", 
    "actor", "acute", "adage", "adapt", "adept", "admin", "admit", "adobe",
    "adopt", "adore", "adorn", "adult", "affix", "afire", "afoot", "afoul",
    "after", "again", "agent", "agile", "aging", "aglow", "agony", "agree",
    "ahead", "aisle", "alarm", "album", "alert", "algae", "alibi", "alien",
    "align", "alike", "alive", "allay", "alley", "allot", "allow", "alloy",
    "aloft", "alone", "along", "aloof", "aloud", "alpha", "altar", "alter",
    "amass", "amaze", "amber", "amble", "amend", "amiss", "amity", "among",
    "ample", "amply", "amuse", "angel", "anger", "angle", "angry", "angst",
    "anime", "ankle", "annex", "annoy", "annul", "anode", "antic", "anvil",
    "aorta", "apart", "aphid", "aping", "apnea", "apple", "apply", "apron",
    "aptly", "arbor", "ardor", "arena", "argue", "arise", "armed", "armor",
    "aroma", "arose", "array", "arrow", "arson", "artsy", "ascot", "ashen",
    "aside", "askew", "aspen", "asset", "atoll", "atone", "attic", "audio",
    "audit", "auger", "aught", "augur", "aunty", "avail", "avert", "avian",
    "avoid", "await", "awake", "award", "aware", "awash", "awful", "awoke",
    "axial", "axiom", "axion", "azure", "bacon", "badge", "badly", "bagel"
];

function getWordsByLength(length) {
    return WORD_LIST.filter(word => word.length === length);
}
function getRandomWord(length) {
    const words = getWordsByLength(length);
    return words[Math.floor(Math.random() * words.length)];
}
