/* =========================================
   WESH KAYEN?
   Events + countdown + community plans
   + favourites + map + full translations
   + Supabase connection test
========================================= */


/* 1. SUPABASE CONNECTION */

const WK_SUPABASE_URL = "https://ijlowhsqxrnoqhehrlml.supabase.co";
const WK_SUPABASE_KEY = "sb_publishable_iRyzK7p3mfDHWqQHWTKVZw_bIIjyBFB";

if (!window.supabase) {
  throw new Error("Supabase library is not loaded. Check index.html.");
}

const wkSupabase = window.supabase.createClient(
  WK_SUPABASE_URL,
  WK_SUPABASE_KEY
);

window.wkSupabase = wkSupabase;

console.log("WESH KAYEN: Supabase client created.");

wkSupabase
  .from("tags")
  .select("id")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase test failed:", error.message);
    } else {
      console.log("SUCCESS! Supabase database is reachable.", data);
    }
  });
/* TEMPORARY: TEST COMMUNITY REGISTRATION */

async function testCommunityRegistration() {
  const { data: { user }, error: authError } =
    await wkSupabase.auth.getUser();

  if (authError || !user) {
    alert("Please log in first.");
    return;
  }

  const { data, error } = await wkSupabase.rpc(
    "register_for_activity",
    {
      p_activity_id: "c629d229-7e78-4e97-b5e6-d24a9e8147c2"
    }
  );

  if (error) {
    console.error(error);
    alert("Registration failed: " + error.message);
    return;
  }

  console.log("Registration successful:", data);
  alert("Registration successful!");
}

window.testCommunityRegistration = testCommunityRegistration;
document
  .getElementById("testRegistrationButton")
  ?.addEventListener("click", testCommunityRegistration);

/* 2. EVENT LISTINGS */

const events = [
  {
    id: "raina-rai",
    title: "Raïna Raï et Caméléon en concert",
    category: "music",
    icon: "♫",
    date: "2026-12-09T19:30:00+01:00",
    dateLabel: "9 December 2026 · 19:30",
    place: "Algiers Opera House, Ouled Fayet",
    description: "A live concert pairing Raïna Raï and Caméléon, mixing raï and rock.",
    price: "Ticketed · Check organiser",
    source: "https://dzdia.com/event/raina-rai-et-cameleon-en-concert-a-alger/",
    lat: 36.7085,
    lng: 2.9475
  },
  {
    id: "film-festival",
    title: "13e Festival international du film d’Alger",
    category: "culture",
    icon: "🎬",
    date: "2026-12-05T10:00:00+01:00",
    endDate: "2026-12-12T17:00:00+01:00",
    dateLabel: "5–12 December 2026",
    place: "Multiple venues across Algiers",
    description: "The 13th Algiers International Film Festival, with screenings across the city.",
    price: "Check screening and ticket details",
    source: "https://www.dzevent.com/events/13e-festival-international-du-film-d-alger-aiff-2026-mwqo2zt7",
    lat: 36.7538,
    lng: 3.0588
  },
  {
    id: "theatre-festival",
    title: "Festival national du théâtre professionnel",
    category: "culture",
    icon: "🎭",
    date: "2026-12-22T10:00:00+01:00",
    endDate: "2026-12-31T20:00:00+01:00",
    dateLabel: "22–31 December 2026",
    place: "Théâtre National Algérien, Place Port Saïd",
    description: "A showcase of Algerian professional theatre productions.",
    price: "Check organiser",
    source: "https://joinmeeps.com/fr/event/festival-national-du-theatre-professionnel-fntp-g4c5wp1t",
    lat: 36.7844,
    lng: 3.0617
  },
  {
    id: "fpa",
    title: "FPA 2026 & EXPOFINANCES",
    category: "business",
    icon: "✧",
    date: "2026-12-17T10:00:00+01:00",
    endDate: "2026-12-26T18:00:00+01:00",
    dateLabel: "17–26 December 2026",
    place: "Palais des Expositions SAFEX, Pins Maritimes",
    description: "The 34th Algerian Production Fair alongside an exhibition for banking, insurance and financial products.",
    price: "Check admission",
    source: "https://www.algeriaexhibitions.dz/en/calendar",
    lat: 36.7395,
    lng: 3.1815
  },
  {
    id: "cosmetica",
    title: "COSMETICA AFRICA 2027",
    category: "business",
    icon: "✿",
    date: "2027-01-13T10:00:00+01:00",
    endDate: "2027-01-16T18:00:00+01:00",
    dateLabel: "13–16 January 2027",
    place: "Palais des Expositions SAFEX",
    description: "International exhibition for cosmetics, perfumery and hygiene.",
    price: "Check admission",
    source: "https://www.algeriaexhibitions.dz/en/events",
    lat: 36.7395,
    lng: 3.1815
  },
  {
    id: "devfest",
    title: "DevFest Algiers 2026",
    category: "tech",
    icon: "⌘",
    date: "2026-12-02T09:00:00+01:00",
    endDate: "2026-12-12T17:00:00+01:00",
    dateLabel: "2–12 December 2026",
    place: "Higher National School of Computer Science, Bab Ezzouar",
    description: "A developer event featuring talks on Google technologies and AI, followed by a hackathon. The supplied listing describes free registration.",
    price: "Free registration listed",
    source: "https://tickdz.com/events/devfest-algiers-2026-bb972fc2",
    lat: 36.7135,
    lng: 3.1823
  },
  {
    id: "diaspora-conference",
    title: "International Conference on African Diaspora and Transatlantic Studies",
    category: "tech",
    icon: "✎",
    date: "2026-12-16T09:00:00+01:00",
    endDate: "2026-12-17T18:00:00+01:00",
    dateLabel: "16–17 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "Academic research conference on African diaspora and transatlantic studies.",
    price: "Check registration",
    source: "https://conferencenext.com/event-icadts-algiers-dz-202612-101186319",
    lat: 36.7457,
    lng: 3.0737
  },
  {
    id: "gerontology",
    title: "International Forum on Gerontology and Elder Wellness",
    category: "tech",
    icon: "✚",
    date: "2026-12-22T09:00:00+01:00",
    endDate: "2026-12-23T18:00:00+01:00",
    dateLabel: "22–23 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "A forum for researchers and healthcare professionals focused on healthy ageing.",
    price: "Check registration",
    source: "https://v0-academic-world-research.vercel.app/conference/102219298",
    lat: 36.7457,
    lng: 3.0737
  },
  {
    id: "ewaste",
    title: "International Conference on E-Waste Management",
    category: "tech",
    icon: "♻",
    date: "2026-12-24T09:00:00+01:00",
    endDate: "2026-12-25T18:00:00+01:00",
    dateLabel: "24–25 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "Conference covering e-waste management and circular economy strategies.",
    price: "Check registration",
    source: "https://academicworldresearch.org/event-icewmce-algiers-dz-202612-101232930",
    lat: 36.7457,
    lng: 3.0737
  }
];


/* 3. TRANSLATIONS */

const translations = {
  en: {
    profileWelcome: "Welcome",
profileOverview: "Overview",
profileInterests: "My interests",
profileMyActivities: "My activities",
profileOrganised: "Organised by me",
profileNotifications: "Notifications",
profileGallery: "My gallery",
profileSavedEvents: "Saved events",
profileWishlist: "My wishlist",
profileEdit: "Edit profile",
profileUpcoming: "Upcoming",
profilePending: "Pending",
profilePast: "Past activities",
profileDisplayName: "Display name",
profileUsername: "Username",
profileBio: "Bio",
profileVisibility: "Profile visibility",
profileShowInterests: "Show my interests",
profileShowActivities: "Show my activities",
profileSaveChanges: "Save changes",
profileUploadAvatar: "Change profile picture",
profileUploadGallery: "Add photos",
profileUpcomingCount: "Upcoming",
profileOrganisedCount: "Organised",
profileAttendedCount: "Attended",
profileSavedCount: "Saved",
    navDiscover: "Discover",
    navCommunity: "Community plans",
    navHow: "How to participate?",
    navMap: "Map",
    navFaq: "FAQ",
    navContact: "Contact",
    navProfile: "My Profile",
    heroKicker: "THE CITY IS YOURS TO EXPLORE",
    heroText: "Events, new encounters and spontaneous plans. Discover what's happening in Algiers.",
    exploreButton: "Discover events",
    makePlanButton: "Create a plan",

    introEyebrow: "YOUR CITY, YOUR STORIES",
    introTitle: "Algiers is moving.<br>Coming along?",
    introText: "Concerts, exhibitions, festivals or outings with friends. Find your next plan or create one yourself.",

    eventsEyebrow: "01 / WHAT'S ON?",
    eventsTitle: "Discover",
    eventSearch: "Search events, places or activities...",
    allCategories: "All events",
    music: "Music & live shows",
    culture: "Culture & heritage",
    business: "Exhibitions & art",
    tech: "Technology & conferences",
    eventCount: "event(s) listed",
    sourceNote: "Event details are examples collected from the sources linked on each card. Check dates, access and ticket availability with the organiser before attending.",

    communityEyebrow: "02 / YOUR IDEA, YOUR PEOPLE",
    communityTitle: "Not an official event?<br><em>Make it a plan.</em>",
    communityIntro: "Planning a picnic, a museum visit, a photo walk or a study session? Post your idea and invite people to join.",
    communityStamp: "OPEN TO EVERYONE ✳",
    noticeboard: "THE COMMUNITY NOTICEBOARD",
    gotPlan: "Got a plan?",
    planIntro: "Put it out there. Your next favourite memory might start here.",
    createPlan: "+ Create a community plan",
    createHeading: "MAKE SOMETHING HAPPEN",
    createSubheading: "Create your invitation",
    planQuestion: "What are you planning?",
    planDescription: "Tell people about it",
    planDate: "Date",
    planTime: "Starting time",
    planPlace: "Meeting place",
    planRequirements: "Requirements / what to bring",
    planCost: "Cost",
    free: "Free",
    paid: "Paid / shared costs",
    planSpots: "Maximum people",
    planOrganizer: "Organiser nickname",
    publishPlan: "Publish my plan ✳",
    planFootnote: "Demo project: your plan is saved only in this browser. Don't post private contact details or sensitive personal information.",
    boardTitle: "Plans made by people like you",
    emptyPlans: "No plans yet. Be the first to pin one up!",

    howEyebrow: "03 / HOW DOES IT WORK?",
    howTitle: "From \"we should go\" to \"see you there!\"",
    howIntro: "Making a plan is easy. Here's how.",
    step1Title: "Dream it up",
    step1Text: "Think of something fun: a picnic, a walk, a game night or a little adventure.",
    step2Title: "Set the details",
    step2Text: "Choose a date, time and public meeting point. Add requirements and a participant limit.",
    step3Title: "Post your plan",
    step3Text: "Fill in the form and publish. Your invitation appears on the community board.",
    step4Title: "Find your people",
    step4Text: "Visitors can press \"I'd like to join\" to show interest in your plan.",
    makePlanCta: "Okay, let's make a plan!",

    mapEyebrow: "04 / FIND YOUR WAY",
    mapTitle: "Algiers on the map",
    mapCaption: "Map markers show example event locations. Confirm the exact venue with the organiser.",

    savedEyebrow: "05 / YOUR LITTLE COLLECTION",
    savedTitle: "Saved for later",
    savedIntro: "Keep the events you don't want to forget.",
    emptySaved: "Your saved events will appear here.",

    faqEyebrow: "06 / THE LITTLE FAQ",
    faqTitle: "Questions?<br>We've got you.",
    faqIntro: "A few things to know before you head out.",
    faq1q: "Is WESH KAYEN free to use?",
    faq1a: "Yes! Discovering events and creating a community plan on this demo website is free. Some listed events may charge admission.",
    faq2q: "Can I organise my own outing?",
    faq2a: "Absolutely. Open the Community Plans section, fill in the form and publish your invitation.",
    faq3q: "Can I join someone else's plan?",
    faq3a: "In this prototype, you can press the join button to register your interest on this device. It is a demonstration, not a real booking.",
    faq4q: "Are the events verified?",
    faq4a: "Event details are provided with source links, but this school-project demo does not independently verify organisers, dates, tickets or changes. Check the original source before attending.",
    faq5q: "Can I save an event?",
    faq5a: "Yes. Use the heart button on an event card. Your saved list is stored in this browser.",
    faq6q: "Does the countdown update?",
    faq6a: "Yes. It calculates the time remaining until the event's listed start date and time.",

    contactEyebrow: "07 / SAY HELLO",
    contactTitle: "Got something to share?",
    contactIntro: "Found an event we missed? Have an idea for the website? We'd love to hear it.",
    contactDisclaimer: "School-project concept. These are demonstration contact details, not active accounts.",
    contactDecoration: "See you<br>around, Dzayer!",
    footerText: "Made for Algiers, with love.",
    backTop: "Back to top ↑",
    footerSmall: "School project prototype · 2026",

    details: "Details",
    save: "Save event",
    eventInAlgiers: "EVENT IN ALGIERS",
    date: "Date:",
    place: "Place:",
    admission: "Admission:", checkSource: "Check the supplied event source ↗",
    confirmEvent: "Please confirm the event details with its organiser before attending.",
    ended: "This event has ended",
    happening: "Happening now!",
    startsIn: "Starts in",
    days: "d",
    hours: "h",
    minutes: "m",
    seconds: "s",
    planTag: "COMMUNITY PLAN",
    bring: "Bring:",
    justBring: "Just bring yourself!",
    organisedBy: "Organised by",
    interested: "interested",
    planFull: "Plan is full",
    join: "I'd like to join",
    demoCounter: "Demo interest counter, stored on this device.",
    invalidDate: "Please enter a valid date and time.",
    futureDate: "Please choose a date and time in the future.",
    fillRequired: "Please fill in all the required fields.",
    published: "Your community plan has been published on this device!",
    fullAlert: "Sorry, this plan is full.",
    mapError: "The map needs an internet connection to load.",
    profileSaveChanges: "Save changes",
profileOverview: "Overview",
profileInterests: "Interests",
profileMyActivities: "My activities",
profileOrganised: "Organised",
profileNotifications: "Notifications",
profileGallery: "Gallery",
profileSavedEvents: "Saved events",
profileWishlist: "Wishlist",
profileEdit: "Edit profile",
profileDisplayName: "Display name",
profileBio: "Bio",
profileVisibility: "Profile visibility",
profileShowInterests: "Show my interests",
profileShowActivities: "Show my activities",
profileUploadAvatar: "Upload profile picture",
profileUploadGallery: "Upload gallery photos",

profileEyebrow: "YOUR WESH KAYEN? SPACE",
profileWelcomeHeading: "Welcome back,",profileWelcomeText: "Your activities, your interests, your little corner of Algiers.",
profileYourProfile: "YOUR PROFILE",
profileChangePicture: "Change picture",
profileOverviewEyebrow: "01 / YOUR ACTIVITY",
profileOverviewHeading: "Your overview",profileSettings: "Settings",
profilePhotoGallery: "Photo gallery",
interestsFollowing: "Interests I follow",
interestsIntro: "Choose the topics you're interested in. Your interests are private by default.",
interestsExplore: "Explore interests",
interestsSearch: "Search interests...",
interestsCreateHeading: "Can't find your interest?",
interestsCreateText: "Create a custom tag for everyone to discover.",
interestsCreateButton: "+ Create interest",
interestsLoading: "Loading interests...",
interestsLoadingMine: "Loading your interests...",
interestsEmpty: "You haven't followed any interests yet.",
interestsEmptyAvailable: "No interests available yet.",
interestsFollow: "+ Follow",
interestsFollowingButton: "✓ Following",
interestsCreatePlaceholder: "e.g. Cosplay, Indie films...",interestsCreateSuccess: "Interest created successfully!",
interestsUpdateError: "Couldn't update that interest. Please try again.",
profileEyebrow: "YOUR WESH KAYEN? SPACE",
profileWelcomeHeading: "Welcome back,",profileWelcomeText: "Your activities, your interests, your little corner of Algiers.",
profileYourProfile: "YOUR PROFILE",
profileChangePicture: "Change picture",profileOverviewEyebrow: "01 / YOUR ACTIVITY",
profileOverviewHeading: "Your overview",profileSettings: "Settings",
profilePhotoGallery: "Photo gallery",
    overviewUpcoming: "Upcoming",
overviewAttended: "Attended",
overviewSaved: "Saved",
    myActivitiesEyebrow: "03 / WHERE YOU'RE GOING",
myActivitiesHeading: "My activities",
myActivitiesUpcomingTab: "Upcoming",
myActivitiesPendingTab: "Pending requests",
myActivitiesPastTab: "Past activities",
myActivitiesUpcomingHeading: "Upcoming activities",
myActivitiesUpcomingEmpty: "Your upcoming activities will appear here.",
myActivitiesPendingHeading: "Pending requests",
myActivitiesPendingEmpty: "Requests waiting for a decision will appear here.",
myActivitiesPastHeading: "Past activities",
myActivitiesPastEmpty: "Your past activities will appear here.",
    organisedEyebrow: "04 / YOUR IDEAS IN ACTION",
organisedHeading: "Organised by me",
organisedCreatePlan: "Create a plan ↗",
organisedEmpty: "Activities you've organised will appear here.",
    notificationsEyebrow: "05 / WHAT'S HAPPENING",
notificationsHeading: "Notifications",
notificationsUnread: "0 unread",
notificationsEmpty: "Your notifications will appear here.",
    galleryEyebrow: "06 / LITTLE MOMENTS",
galleryHeading: "My photo gallery",
galleryDescription: "Share a few pictures of your hobbies, projects and interests.",
galleryAdd: "+ Add pictures",
galleryEmpty: "Your gallery is empty for now.",
galleryPrivacy: "You control whether your gallery is public or private. Avoid uploading pictures that reveal private information or your location.",
    savedEventsEyebrow: "07 / FOR ANOTHER DAY",
savedEventsHeading: "Saved events",
savedEventsEmpty: "Your saved events will appear here.",
wishlistEyebrow: "08 / SOMEDAY, MAYBE?",
wishlistHeading: "My wishlist",
wishlistEmpty: "No community wishes yet. Be the first to share an idea!",

wishlistIntro: "What activities would you love to see happen in Algiers? Share your ideas with the community.",wishlistCreateHeading: "Suggest an activity",
wishlistCommunityHeading: "Community wishes",

wishlistTitleLabel: "Activity title",
wishlistDescriptionLabel: "Description",
wishlistCategoryLabel: "Category",
wishlistLocationLabel: "Preferred location",

wishlistTitlePlaceholder: "e.g. Pottery workshops in Algiers",
wishlistDescriptionPlaceholder: "Describe the activity you'd love to see...",
wishlistLocationPlaceholder: "e.g. Algiers, Bab El Oued...",

wishlistPublish: "Publish wish",
wishlistCancel: "Cancel",
    wishlistChooseCategory: "Choose a category",
wishlistCatCulture: "Culture",
wishlistCatMusic: "Music",
wishlistCatSports: "Sports",
wishlistCatFood: "Food",
wishlistCatTechnology: "Technology",
wishlistCatArt: "Art",
wishlistCatOutdoors: "Outdoors",
wishlistCatOther: "Other",
wishlistLoading: "Loading wishes...",
    editProfileEyebrow: "09 / MAKE IT YOURS",
editProfileHeading: "Edit my profile",
editProfileAbout: "About me",
editProfileNamePlaceholder: "What should people call you?",
editProfileBioPlaceholder: "Tell the community a little about yourself...",
editProfilePublic: "Public profile",
editProfilePrivate: "Private profile",
editProfileShowInterests: "Show my interests on my public profile",
editProfileShowActivities: "Show my activities on my public profile",
editProfileSave: "Save changes ✳",
dashboardBack: "← Back to Discover",
  },

  fr: {
    profileWelcome: "Bienvenue",
profileOverview: "Vue d'ensemble",
profileInterests: "Mes centres d'intérêt",
profileMyActivities: "Mes activités",
profileOrganised: "Organisées par moi",
profileNotifications: "Notifications",
profileGallery: "Ma galerie",
profileSavedEvents: "Événements enregistrés",
profileWishlist: "Ma liste d'envies",
profileEdit: "Modifier le profil",
profileUpcoming: "À venir",
profilePending: "En attente",
profilePast: "Activités passées",
profileDisplayName: "Nom affiché",
profileUsername: "Nom d'utilisateur",
profileBio: "Biographie",
profileVisibility: "Visibilité du profil",
profileShowInterests: "Afficher mes centres d'intérêt",
profileShowActivities: "Afficher mes activités",
profileSaveChanges: "Enregistrer les modifications",
profileUploadAvatar: "Changer la photo de profil",
profileUploadGallery: "Ajouter des photos",
profileUpcomingCount: "À venir",
profileOrganisedCount: "Organisées",
profileAttendedCount: "Participées",
profileSavedCount: "Enregistrées",
    navDiscover: "Découvrir",
    navCommunity: "Plans communautaires",
    navHow: "Comment participer ?",
    navMap: "Carte",
    navFaq: "FAQ",
    navContact: "Contact",
    navProfile: "Mon profil",
    heroKicker: "LA VILLE EST À VOUS",
    heroText: "Des événements, des rencontres et des plans improvisés. Découvre ce qui se passe à Alger.",
    exploreButton: "Découvrir les événements",
    makePlanButton: "Créer un plan",

    introEyebrow: "TA VILLE, TES HISTOIRES",
    introTitle: "Alger bouge.<br>Tu viens ?",
    introText: "Concerts, expositions, festivals ou sorties entre amis. Trouve ton prochain plan ou crée-en un toi-même.",

    eventsEyebrow: "01 / À L'AFFICHE",
    eventsTitle: "À découvrir",
    eventSearch: "Rechercher un événement, un lieu ou une activité...",
    allCategories: "Tous les événements",
    music: "Musique et spectacles",
    culture: "Culture et patrimoine",
    business: "Expositions et art",
    tech: "Technologie et conférences",
    eventCount: "événement(s) affiché(s)",
    sourceNote: "Les détails des événements sont des exemples issus des sources indiquées sur chaque carte. Vérifie les dates, les conditions d'accès et les billets auprès de l'organisateur avant de participer.",

    communityEyebrow: "02 / TON IDÉE, TON MONDE",
    communityTitle: "Pas un événement officiel ?<br><em>Propose une sortie.</em>",
    communityIntro: "Tu prépares un pique-nique, une visite de musée, une balade photo ou une session d'étude ? Publie ton idée et invite d'autres personnes à participer.",
    communityStamp: "OUVERT À TOUS ✳",
    noticeboard: "LE TABLEAU COMMUNAUTAIRE",
    gotPlan: "Une idée de sortie ?",
    planIntro: "Propose-la ! Ton prochain bon souvenir pourrait commencer ici.",
    createPlan: "+ Créer un plan communautaire",
    createHeading: "FAISONS BOUGER LES CHOSES",
    createSubheading: "Crée ton invitation",
    planQuestion: "Qu'est-ce que tu prépares ?",
    planDescription: "Présente ton idée",
    planDate: "Date",
    planTime: "Heure de début",
    planPlace: "Lieu de rendez-vous",
    planRequirements: "À prévoir / que faut-il apporter ?",
    planCost: "Coût",
    free: "Gratuit",
    paid: "Payant / frais partagés",
    planSpots: "Nombre maximum de personnes",
    planOrganizer: "Pseudo de l'organisateur",
    publishPlan: "Publier mon plan ✳",
    planFootnote: "Projet de démonstration : ton plan est enregistré uniquement dans ce navigateur. Ne publie pas de coordonnées privées ni d'informations personnelles sensibles.",
    boardTitle: "Des plans proposés par la communauté",
    emptyPlans: "Aucun plan pour le moment. Sois le premier à proposer une sortie !",

    howEyebrow: "03 / COMMENT ÇA MARCHE ?",
    howTitle: "De « on devrait y aller » à « à tout à l'heure ! »",
    howIntro: "Organiser une sortie, c'est simple. Voici comment.",
    step1Title: "Imagine ta sortie",
    step1Text: "Trouve une idée sympa : pique-nique, balade, soirée jeux ou petite aventure.",
    step2Title: "Précise les détails",
    step2Text: "Choisis une date, une heure et un lieu de rendez-vous public. Ajoute les informations utiles et le nombre de participants.",
    step3Title: "Publie ton plan",
    step3Text: "Remplis le formulaire et publie ton invitation. Elle apparaîtra sur le tableau communautaire.",
    step4Title: "Trouve ton groupe",
    step4Text: "Les visiteurs peuvent cliquer sur « Je souhaite participer » pour montrer leur intérêt.",
    makePlanCta: "Allez, on organise une sortie !",

    mapEyebrow: "04 / TROUVE TON CHEMIN",
    mapTitle: "Alger sur la carte",
    mapCaption: "Les marqueurs indiquent des lieux d'événements donnés à titre d'exemple. Confirme le lieu exact auprès de l'organisateur.",

    savedEyebrow: "05 / TA PETITE COLLECTION",
    savedTitle: "À garder pour plus tard",
    savedIntro: "Retrouve ici les événements à ne pas oublier.",
    emptySaved: "Tes événements enregistrés apparaîtront ici.",

    faqEyebrow: "06 / PETITE FAQ",
    faqTitle: "Des questions ?<br>On t'explique.",
    faqIntro: "Quelques informations utiles avant de sortir.",
    faq1q: "WESH KAYEN est-il gratuit ?",
    faq1a: "Oui ! La découverte des événements et la création d'un plan communautaire sont gratuites sur ce site de démonstration. Certains événements peuvent toutefois être payants.",
    faq2q: "Puis-je organiser ma propre sortie ?",
    faq2a: "Bien sûr. Ouvre la section Plans communautaires, remplis le formulaire et publie ton invitation.",
    faq3q: "Puis-je participer au plan de quelqu'un d'autre ?",
    faq3a: "Dans ce prototype, tu peux utiliser le bouton de participation pour manifester ton intérêt depuis cet appareil. Il s'agit d'une démonstration, pas d'une véritable réservation.",
    faq4q: "Les événements sont-ils vérifiés ?",
    faq4a: "Les détails sont accompagnés de liens vers leurs sources, mais ce projet de démonstration ne vérifie pas indépendamment les organisateurs, les dates, les billets ou les changements. Consulte la source originale avant de participer.",
    faq5q: "Puis-je enregistrer un événement ?",
    faq5a: "Oui. Utilise le bouton en forme de cœur sur une carte. Ta liste est enregistrée dans ce navigateur.",
    faq6q: "Le compte à rebours se met-il à jour ?",
    faq6a: "Oui. Il calcule le temps restant avant la date et l'heure de début indiquées.",

    contactEyebrow: "07 / DIS-NOUS BONJOUR",
    contactTitle: "Quelque chose à partager ?",
    contactIntro: "Tu connais un événement qu'on a oublié ? Tu as une idée pour le site ? Nous serions ravis de la découvrir.",
    contactDisclaimer: "Projet scolaire. Ces coordonnées sont fictives et ne correspondent pas à des comptes actifs.",
    contactDecoration: "À bientôt<br>dans les rues d'Alger !",
    footerText: "Créé pour Alger, avec amour.",
    backTop: "Retour en haut ↑",
    footerSmall: "Prototype de projet scolaire · 2026",

    details: "Détails",
    save: "Enregistrer l'événement",    eventInAlgiers: "ÉVÉNEMENT À ALGER",
    date: "Date :",
    place: "Lieu :",
    admission: "Entrée :",
    checkSource: "Consulter la source de l'événement ↗",
    confirmEvent: "Confirme les détails auprès de l'organisateur avant de participer.",
    ended: "Cet événement est terminé",
    happening: "En cours !",
    startsIn: "Commence dans",
    days: "j",
    hours: "h",
    minutes: "min",
    seconds: "s",
    planTag: "PLAN COMMUNAUTAIRE",
    bring: "À apporter :",
    justBring: "Viens comme tu es !",
    organisedBy: "Organisé par",
    interested: "intéressé(s)",
    planFull: "Complet",
    join: "Je souhaite participer",
    demoCounter: "Compteur de démonstration, enregistré sur cet appareil.",
    invalidDate: "Saisis une date et une heure valides.",
    futureDate: "Choisis une date et une heure dans le futur.",
    fillRequired: "Remplis tous les champs obligatoires.",
    published: "Ton plan communautaire a été publié sur cet appareil !",
    fullAlert: "Désolé, ce plan est complet.",
    mapError: "Une connexion Internet est nécessaire pour charger la carte.",      profileSaveChanges: "Enregistrer les modifications",
profileOverview: "Aperçu",profileInterests: "Centres d'intérêt",
profileMyActivities: "Mes activités",
profileOrganised: "Organisés",
profileNotifications: "Notifications",
profileGallery: "Galerie",
profileSavedEvents: "Événements enregistrés",
profileWishlist: "Liste de souhaits",
profileEdit: "Modifier le profil",
profileDisplayName: "Nom affiché",
profileBio: "Biographie",
profileVisibility: "Visibilité du profil",
profileShowInterests: "Afficher mes centres d'intérêt",profileShowActivities: "Afficher mes activités",
profileUploadAvatar: "Téléverser une photo de profil",
profileUploadGallery: "Téléverser des photos",
profileEyebrow: "TON ESPACE",
profileWelcomeText: "Gère ton profil et découvre ta communauté.",
profileYourProfile: "TON PROFIL",
profileChangePicture: "Changer de photo",
profileOverviewEyebrow: "TON ESPACE PERSONNEL",
profileOverviewHeading: "Ton aperçu",
profileSettings: "Paramètres",
profilePhotoGallery: "Galerie photos",
profileWelcomeHeading: "Bon retour,",
interestsFollowing: "Mes centres d'intérêt",
interestsIntro: "Choisis les sujets qui t'intéressent. Tes abonnements sont privés par défaut.",
interestsExplore: "Explorer les centres d'intérêt",
interestsSearch: "Rechercher un centre d'intérêt...",
interestsCreateHeading: "Tu ne trouves pas ton centre d'intérêt ?",
interestsCreateText: "Crée un tag personnalisé que tout le monde pourra découvrir.",interestsCreateButton: "+ Créer un centre d'intérêt",
interestsLoading: "Chargement des centres d'intérêt...",
interestsLoadingMine: "Chargement de tes centres d'intérêt...",
interestsEmpty: "Tu ne suis encore aucun centre d'intérêt.",
interestsEmptyAvailable: "Aucun centre d'intérêt disponible.",interestsFollow: "+ Suivre",
interestsFollowingButton: "✓ Abonné",
interestsCreatePlaceholder: "Ex. : Cosplay, cinéma indépendant...",
interestsCreateSuccess: "Centre d'intérêt créé avec succès !",
interestsUpdateError: "Impossible de modifier cet abonnement. Réessaie.",
    profileEyebrow: "VOTRE ESPACE WESH KAYEN ?",    profileWelcomeHeading: "Bon retour,",    profileWelcomeText: "Vos activités, vos centres d'intérêt, votre petit coin d'Alger.",    profileYourProfile: "VOTRE PROFIL",
    profileChangePicture: "Changer la photo",
    profileOverviewEyebrow: "01 / VOTRE ACTIVITÉ",
    profileOverviewHeading: "Votre aperçu",
    profileSettings: "Paramètres",
    profilePhotoGallery: "Galerie photos",
    overviewUpcoming: "À venir",
overviewAttended: "Participations",
overviewSaved: "Enregistrés",
    myActivitiesEyebrow: "03 / VOS PROCHAINES SORTIES",
myActivitiesHeading: "Mes activités",
myActivitiesUpcomingTab: "À venir",myActivitiesPendingTab: "Demandes en attente",
myActivitiesPastTab: "Activités passées",
myActivitiesUpcomingHeading: "Activités à venir",
myActivitiesUpcomingEmpty: "Vos prochaines activités apparaîtront ici.",
myActivitiesPendingHeading: "Demandes en attente",
myActivitiesPendingEmpty: "Les demandes en attente de décision apparaîtront ici.",
myActivitiesPastHeading: "Activités passées",
myActivitiesPastEmpty: "Vos activités passées apparaîtront ici.",
    organisedEyebrow: "04 / VOS IDÉES EN ACTION",
organisedHeading: "Organisées par moi",
organisedCreatePlan: "Créer un projet ↗",
organisedEmpty: "Les activités que vous avez organisées apparaîtront ici.",
    notificationsEyebrow: "05 / QUOI DE NEUF ?",
notificationsHeading: "Notifications",
notificationsUnread: "0 non lues",
notificationsEmpty: "Vos notifications apparaîtront ici.",
    galleryEyebrow: "06 / PETITS MOMENTS",
galleryHeading: "Ma galerie photos",
galleryDescription: "Partagez quelques photos de vos loisirs, projets et centres d'intérêt.",
galleryAdd: "+ Ajouter des photos",
galleryEmpty: "Votre galerie est encore vide.",
galleryPrivacy: "Vous choisissez si votre galerie est publique ou privée. Évitez de publier des photos révélant des informations personnelles ou votre localisation.",
    savedEventsEyebrow: "07 / POUR UN AUTRE JOUR",
savedEventsHeading: "Événements enregistrés",
savedEventsEmpty: "Vos événements enregistrés apparaîtront ici.",
    wishlistEyebrow: "08 / UN JOUR, PEUT-ÊTRE ?",
wishlistHeading: "Ma liste de souhaits",
wishlistEmpty: "Aucun souhait pour le moment. Soyez le premier à partager une idée !",

wishlistIntro: "Quelles activités aimeriez-vous voir proposées à Alger ? Partagez vos idées avec la communauté.",
wishlistCreateHeading: "Proposer une activité",
wishlistCommunityHeading: "Les souhaits de la communauté",

wishlistTitleLabel: "Titre de l'activité",
wishlistDescriptionLabel: "Description",
wishlistCategoryLabel: "Catégorie",
wishlistLocationLabel: "Lieu souhaité",

wishlistTitlePlaceholder: "Ex. : Ateliers de poterie à Alger",
wishlistDescriptionPlaceholder: "Décrivez l'activité que vous aimeriez voir organisée...",
wishlistLocationPlaceholder: "Ex. : Alger, Bab El Oued...",

wishlistPublish: "Publier mon souhait",
wishlistCancel: "Annuler",
    wishlistChooseCategory: "Choisir une catégorie",
wishlistCatCulture: "Culture",
wishlistCatMusic: "Musique",
wishlistCatSports: "Sports",
wishlistCatFood: "Gastronomie",
wishlistCatTechnology: "Technologie",
wishlistCatArt: "Art",
wishlistCatOutdoors: "Activités en plein air",
wishlistCatOther: "Autre",
wishlistLoading: "Chargement des souhaits...",
    editProfileEyebrow: "09 / PERSONNALISEZ VOTRE ESPACE",
editProfileHeading: "Modifier mon profil",
editProfileAbout: "À propos de moi",
editProfileNamePlaceholder: "Comment souhaitez-vous être appelé(e) ?",
editProfileBioPlaceholder: "Parlez un peu de vous à la communauté...",
editProfilePublic: "Profil public",
editProfilePrivate: "Profil privé",
editProfileShowInterests: "Afficher mes centres d'intérêt sur mon profil public",
editProfileShowActivities: "Afficher mes activités sur mon profil public",
editProfileSave: "Enregistrer les modifications ✳",
dashboardBack: "← Retour à Découvrir",
  },
  
  ar: {
    profileWelcome: "مرحباً",
profileOverview: "نظرة عامة",
profileInterests: "اهتماماتي",
profileMyActivities: "أنشطتي",
profileOrganised: "الأنشطة التي أنظمها",
profileNotifications: "الإشعارات",
profileGallery: "معرض الصور",
profileSavedEvents: "الفعاليات المحفوظة",
profileWishlist: "قائمة أمنياتي",
profileEdit: "تعديل الملف الشخصي",
profileUpcoming: "القادمة",
profilePending: "قيد الانتظار",
profilePast: "الأنشطة السابقة",
profileDisplayName: "الاسم الظاهر",
profileUsername: "اسم المستخدم",
profileBio: "نبذة عني",
profileVisibility: "خصوصية الملف الشخصي",
profileShowInterests: "إظهار اهتماماتي",
profileShowActivities: "إظهار أنشطتي",
profileSaveChanges: "حفظ التغييرات",
profileUploadAvatar: "تغيير الصورة الشخصية",
profileUploadGallery: "إضافة صور",
profileUpcomingCount: "القادمة",
profileOrganisedCount: "المنظمة",
profileAttendedCount: "المشاركة فيها",
profileSavedCount: "المحفوظة",
    navDiscover: "اكتشف",
    navCommunity: "الأنشطة المجتمعية",
    navHow: "كيف تشارك؟",
    navMap: "الخريطة",
    navFaq: "الأسئلة الشائعة",
    navContact: "اتصل بنا",
    navProfile: "ملفي الشخصي",
    heroKicker: "المدينة بين يديك لاكتشافها",
    heroText: "فعاليات ولقاءات وخطط عفوية. اكتشف ما يحدث في الجزائر العاصمة.",
    exploreButton: "اكتشف الفعاليات",
    makePlanButton: "أنشئ نشاطاً",

    introEyebrow: "مدينتك، حكاياتك",
    introTitle: "الجزائر تتحرك.<br>هل أنت معنا؟",
    introText: "حفلات ومعارض ومهرجانات ونزهات مع الأصدقاء. اكتشف نشاطك القادم أو أنشئ نشاطاً بنفسك.",

    eventsEyebrow: "01 / ماذا يحدث؟",
    eventsTitle: "اكتشف الفعاليات",
    eventSearch: "ابحث عن فعالية أو مكان أو نشاط...",
    allCategories: "كل الفعاليات",
    music: "الموسيقى والعروض الحية",
    culture: "الثقافة والتراث",
    business: "المعارض والفنون",
    tech: "التكنولوجيا والمؤتمرات",
    eventCount: "فعالية مدرجة",
    sourceNote: "تفاصيل الفعاليات المعروضة أمثلة مأخوذة من المصادر المرتبطة بكل بطاقة. تأكد من التواريخ وشروط الدخول وتوفر التذاكر مع المنظم قبل الحضور.",
    communityEyebrow: "02 / فكرتك، وأشخاصك",
    communityTitle: "ليس حدثاً رسمياً؟<br><em>حوّله إلى نشاط!</em>",
    communityIntro: "هل تخطط لنزهة أو زيارة متحف أو جولة للتصوير أو جلسة دراسة؟ انشر فكرتك وادعُ الآخرين للمشاركة.",
    communityStamp: "الجميع مرحّب بهم ✳",
    noticeboard: "لوحة إعلانات المجتمع",
    gotPlan: "لديك فكرة؟",
    planIntro: "شاركها مع الآخرين. قد تبدأ أجمل ذكرياتك القادمة من هنا.",
    createPlan: "+ أنشئ نشاطاً مجتمعياً",
    createHeading: "لنحوّل الفكرة إلى واقع",
    createSubheading: "أنشئ دعوتك",
    planQuestion: "ما النشاط الذي تخطط له؟",
    planDescription: "أخبر الآخرين عنه",
    planDate: "التاريخ",
    planTime: "وقت البداية",
    planPlace: "مكان اللقاء",
    planRequirements: "المتطلبات / ما يجب إحضاره",
    planCost: "التكلفة",
    free: "مجاني",
    paid: "مدفوع / تقاسم التكاليف",
    planSpots: "العدد الأقصى للمشاركين",
    planOrganizer: "اسم المنظم المستعار",
    publishPlan: "انشر نشاطي ✳",
    planFootnote: "مشروع تجريبي: يُحفظ نشاطك في هذا المتصفح فقط. لا تنشر بيانات الاتصال الخاصة أو المعلومات الشخصية الحساسة.",
    boardTitle: "أنشطة ينظمها أشخاص مثلك",
    emptyPlans: "لا توجد أنشطة بعد. كن أول من يضيف نشاطاً!",

    howEyebrow: "03 / كيف يعمل الموقع؟",
    howTitle: "من «علينا أن نذهب» إلى «أراكم هناك!»",
    howIntro: "تنظيم نشاط أمر سهل. إليك الطريقة.",
    step1Title: "ابتكر فكرة",
    step1Text: "فكر في شيء ممتع: نزهة أو جولة مشي أو ليلة ألعاب أو مغامرة صغيرة.",
    step2Title: "حدد التفاصيل",
    step2Text: "اختر التاريخ والوقت ومكاناً عاماً للقاء. أضف المتطلبات والعدد الأقصى للمشاركين.",
    step3Title: "انشر نشاطك",
    step3Text: "املأ الاستمارة وانشرها. ستظهر دعوتك على لوحة المجتمع.",
    step4Title: "اعثر على أشخاص يشاركونك الاهتمام",
    step4Text: "يمكن للزوار الضغط على زر «أرغب في المشاركة» لإبداء اهتمامهم بنشاطك.",
    makePlanCta: "حسناً، لننظم نشاطاً!",

    mapEyebrow: "04 / اعثر على طريقك",
    mapTitle: "الجزائر على الخريطة",
    mapCaption: "تشير العلامات على الخريطة إلى مواقع الفعاليات النموذجية. تأكد من مكان إقامة النشاط بالتحديد مع المنظم.",

    savedEyebrow: "05 / مجموعتك الصغيرة",
    savedTitle: "محفوظاتك",
    savedIntro: "احتفظ بالفعاليات التي لا تريد نسيانها.",
    emptySaved: "ستظهر الفعاليات التي تحفظها هنا.",

    faqEyebrow: "06 / أسئلة شائعة",
    faqTitle: "لديك أسئلة؟<br>لدينا الإجابات.",
    faqIntro: "إليك بعض المعلومات قبل الانطلاق.",
    faq1q: "هل استخدام WESH KAYEN مجاني؟",
    faq1a: "نعم! اكتشاف الفعاليات وإنشاء الأنشطة المجتمعية على هذا الموقع التجريبي مجاني. لكن بعض الفعاليات المدرجة قد تتطلب رسوم دخول.",
    faq2q: "هل يمكنني تنظيم نزهة بنفسي؟",
    faq2a: "بالتأكيد. افتح قسم الأنشطة المجتمعية، واملأ الاستمارة، ثم انشر دعوتك.",
    faq3q: "هل يمكنني الانضمام إلى نشاط ينظمه شخص آخر؟",
    faq3a: "في هذا النموذج التجريبي، يمكنك الضغط على زر الانضمام لتسجيل اهتمامك على هذا الجهاز. هذا مجرد عرض تجريبي وليس حجزاً حقيقياً.",
    faq4q: "هل الفعاليات موثوقة؟",
    faq4a: "تُعرض تفاصيل الفعاليات مع روابط مصادرها، لكن هذا المشروع المدرسي التجريبي لا يتحقق بشكل مستقل من المنظمين أو التواريخ أو التذاكر أو التغييرات. راجع المصدر الأصلي قبل الحضور.",
    faq5q: "هل يمكنني حفظ فعالية؟",
    faq5a: "نعم. استخدم زر القلب الموجود على بطاقة الفعالية. تُحفظ قائمتك في هذا المتصفح.",
    faq6q: "هل يتحدث العد التنازلي تلقائياً؟",
    faq6a: "نعم. يحسب الوقت المتبقي حتى تاريخ ووقت بداية الفعالية المدرجين.",

    contactEyebrow: "07 / قل مرحباً",
    contactTitle: "هل لديك شيء تود مشاركته؟",
    contactIntro: "هل تعرف فعالية لم نذكرها؟ هل لديك فكرة للموقع؟ يسعدنا أن نسمع منك.",
    contactDisclaimer: "مفهوم مشروع مدرسي. بيانات الاتصال هذه تجريبية وليست حسابات نشطة.",
    contactDecoration: "نراك قريباً<br>في شوارع الجزائر!",
    footerText: "صُنع من أجل الجزائر، بكل حب.",
    backTop: "العودة إلى الأعلى ↑",
    footerSmall: "نموذج مشروع مدرسي · 2026",

    details: "التفاصيل",
    save: "احفظ الفعالية",
    eventInAlgiers: "فعالية في الجزائر العاصمة",
    date: "التاريخ:",
    place: "المكان:",
    admission: "الدخول:",
    checkSource: "راجع مصدر الفعالية ↗",    confirmEvent: "يرجى التأكد من تفاصيل الفعالية مع المنظم قبل الحضور.",
    ended: "انتهت هذه الفعالية",
    happening: "تجري الآن!",
    startsIn: "تبدأ خلال",
    days: "ي",
    hours: "س",
    minutes: "د",
    seconds: "ث",
    planTag: "نشاط مجتمعي",
    bring: "أحضر معك:",
    justBring: "يكفي حضورك!",
        organisedBy: "ينظمه",
    interested: "مهتم",
    planFull: "اكتمل العدد",
    join: "أرغب في المشاركة",
    demoCounter: "عداد اهتمام تجريبي، محفوظ على هذا الجهاز.",    invalidDate: "يرجى إدخال تاريخ ووقت صحيحين.",    futureDate: "يرجى اختيار تاريخ ووقت في المستقبل.",
    fillRequired: "يرجى ملء جميع الحقول المطلوبة.",
    published: "تم نشر نشاطك المجتمعي على هذا الجهاز!",
    fullAlert: "عذراً، اكتمل عدد المشاركين في هذا النشاط.",
    mapError: "تحتاج الخريطة إلى اتصال بالإنترنت حتى يتم تحميلها.",
    profileSaveChanges: "حفظ التغييرات",
profileOverview: "نظرة عامة",
profileInterests: "الاهتمامات",
profileMyActivities: "أنشطتي",
profileOrganised: "الأنشطة التي أنظمها",
profileNotifications: "الإشعارات",
profileGallery: "المعرض",
profileSavedEvents: "الفعاليات المحفوظة",
profileWishlist: "قائمة الأمنيات",
profileEdit: "تعديل الملف الشخصي",
profileDisplayName: "الاسم المعروض",
profileBio: "نبذة شخصية",
profileVisibility: "خصوصية الملف الشخصي",
profileShowInterests: "إظهار اهتماماتي",
profileShowActivities: "إظهار أنشطتي",
profileUploadAvatar: "تحميل صورة الملف الشخصي",
profileUploadGallery: "تحميل صور المعرض",
profileEyebrow: "مساحتك",profileWelcomeText: "أدر ملفك الشخصي واكتشف مجتمعك.",
profileYourProfile: "ملفك الشخصي",
profileChangePicture: "تغيير الصورة",
profileOverviewEyebrow: "لوحة التحكم",
profileOverviewHeading: "نظرة عامة",
profileSettings: "الإعدادات",
profilePhotoGallery: "معرض الصور",
profileWelcomeHeading: "مرحباً بعودتك،",
interestsFollowing: "الاهتمامات التي أتابعها",
interestsIntro: "اختر المواضيع التي تهمك. اهتماماتك خاصة افتراضياً.",
interestsExplore: "استكشف الاهتمامات",interestsSearch: "ابحث عن اهتمامات...",
interestsCreateHeading: "لم تجد اهتمامك؟",
interestsCreateText: "أنشئ تصنيفاً مخصصاً ليتمكن الجميع من اكتشافه.",
interestsCreateButton: "+ إنشاء اهتمام",
interestsLoading: "جارٍ تحميل الاهتمامات...",interestsLoadingMine: "جارٍ تحميل اهتماماتك...",
interestsEmpty: "لم تتابع أي اهتمامات بعد.",
interestsEmptyAvailable: "لا توجد اهتمامات متاحة حالياً.",
interestsFollow: "+ متابعة",
interestsFollowingButton: "✓ تتابعه",
interestsCreatePlaceholder: "مثلاً: التنكر، الأفلام المستقلة...",interestsCreateSuccess: "تم إنشاء الاهتمام بنجاح!",
interestsUpdateError: "تعذر تحديث الاهتمام. حاول مرة أخرى.",
    profileEyebrow: "مساحتك في WESH KAYEN؟",    profileWelcomeHeading: "مرحباً بعودتك،",    profileWelcomeText: "أنشطتك واهتماماتك وركنك الصغير في الجزائر العاصمة.",    profileYourProfile: "ملفك الشخصي",
    profileChangePicture: "تغيير الصورة",
    profileOverviewEyebrow: "01 / نشاطك",
    profileOverviewHeading: "نظرة عامة",
    profileSettings: "الإعدادات",
    profilePhotoGallery: "معرض الصور",
    overviewUpcoming: "القادمة",
    overviewAttended: "الأنشطة التي شاركت فيها",
    overviewSaved: "المحفوظة",
    myActivitiesEyebrow: "03 / إلى أين أنت ذاهب؟",
myActivitiesHeading: "أنشطتي",
myActivitiesUpcomingTab: "القادمة",
myActivitiesPendingTab: "الطلبات المعلقة",
myActivitiesPastTab: "الأنشطة السابقة",
myActivitiesUpcomingHeading: "الأنشطة القادمة",
myActivitiesUpcomingEmpty: "ستظهر أنشطتك القادمة هنا.",
myActivitiesPendingHeading: "الطلبات المعلقة",
myActivitiesPendingEmpty: "ستظهر هنا الطلبات التي تنتظر اتخاذ القرار.",
myActivitiesPastHeading: "الأنشطة السابقة",
myActivitiesPastEmpty: "ستظهر أنشطتك السابقة هنا.",
    organisedEyebrow: "04 / أفكارك قيد التنفيذ",
organisedHeading: "الأنشطة التي نظمتها",
organisedCreatePlan: "أنشئ خطة ↗",
organisedEmpty: "ستظهر هنا الأنشطة التي نظمتها.",
    notificationsEyebrow: "05 / ما الجديد؟",
notificationsHeading: "الإشعارات",
notificationsUnread: "0 غير مقروءة",
notificationsEmpty: "ستظهر إشعاراتك هنا.",
    galleryEyebrow: "06 / لحظات صغيرة",
galleryHeading: "معرض صوري",
galleryDescription: "شارك بعض الصور عن هواياتك ومشاريعك واهتماماتك.",
galleryAdd: "+ أضف صورًا",
galleryEmpty: "معرضك فارغ حاليًا.",
galleryPrivacy: "أنت تتحكم في جعل معرضك عامًا أو خاصًا. تجنب رفع صور تكشف معلومات شخصية أو موقعك.",
    savedEventsEyebrow: "07 / ليوم آخر",
savedEventsHeading: "الفعاليات المحفوظة",
savedEventsEmpty: "ستظهر فعالياتك المحفوظة هنا.",
    wishlistEyebrow: "08 / ربما يومًا ما؟",
wishlistHeading: "قائمة أمنياتي",
wishlistEmpty: "لا توجد أمنيات بعد. كن أول من يشارك فكرة!",

wishlistIntro: "ما الأنشطة التي تتمنى أن تُنظَّم في الجزائر العاصمة؟ شارك أفكارك مع المجتمع.",
wishlistCreateHeading: "اقترح نشاطًا",
wishlistCommunityHeading: "أمنيات المجتمع",

wishlistTitleLabel: "عنوان النشاط",
wishlistDescriptionLabel: "الوصف",
wishlistCategoryLabel: "الفئة",
wishlistLocationLabel: "الموقع المفضّل",

wishlistTitlePlaceholder: "مثال: ورشات للفخار في الجزائر العاصمة",
wishlistDescriptionPlaceholder: "صف النشاط الذي تتمنى تنظيمه...",
wishlistLocationPlaceholder: "مثال: الجزائر العاصمة، باب الوادي...",

wishlistPublish: "انشر الأمنية",
wishlistCancel: "إلغاء",
    wishlistChooseCategory: "اختر فئة",
wishlistCatCulture: "الثقافة",
wishlistCatMusic: "الموسيقى",
wishlistCatSports: "الرياضة",
wishlistCatFood: "الطعام",
wishlistCatTechnology: "التكنولوجيا",
wishlistCatArt: "الفنون",
wishlistCatOutdoors: "الأنشطة الخارجية",
wishlistCatOther: "أخرى",
wishlistLoading: "جارٍ تحميل الأمنيات...",
    editProfileEyebrow: "09 / اجعل ملفك يعبر عنك",
editProfileHeading: "تعديل ملفي الشخصي",
editProfileAbout: "نبذة عني",
editProfileNamePlaceholder: "بماذا تحب أن يناديك الآخرون؟",
editProfileBioPlaceholder: "عرّف المجتمع بنفسك قليلًا...",
editProfilePublic: "ملف شخصي عام",
editProfilePrivate: "ملف شخصي خاص",
editProfileShowInterests: "عرض اهتماماتي في ملفي الشخصي العام",
editProfileShowActivities: "عرض أنشطتي في ملفي الشخصي العام",
editProfileSave: "حفظ التغييرات ✳",
dashboardBack: "← العودة إلى الاستكشاف",
  }
};

/* 4. HELPERS */

const $ = (selector) => document.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Browser storage is unavailable.", error);
  }
}

function t(key) {
  const language = $("#languageSelect")?.value || "fr";
  return translations[language]?.[key] ?? translations.en[key] ?? key;
}

function getCountdown(dateString, endDateString) {
  const now = Date.now();
  const start = new Date(dateString).getTime();
  const end = endDateString ? new Date(endDateString).getTime() : start;

  if (now > end) return t("ended");
  if (now >= start) return t("happening");

  const remaining = start - now;
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return `${t("startsIn")} ${days}${t("days")} ${hours}${t("hours")} ${minutes}${t("minutes")} ${seconds}${t("seconds")}`;
}


/* 5. FAVOURITES */

let savedEvents = readStorage("wk_saved_events", []);

function saveEvent(id) {
  if (savedEvents.includes(id)) {
    savedEvents = savedEvents.filter(item => item !== id);
  } else {
    savedEvents.push(id);
  }

  writeStorage("wk_saved_events", savedEvents);
  renderEvents();
  renderSaved();
}


/* 6. EVENT CARDS */

function eventCard(event) {
  const saved = savedEvents.includes(event.id);
  const hasCoordinates =
    typeof event.lat === "number" &&
    typeof event.lng === "number";

  return `    <article class="event-card">
      <div class="event-art ${event.category}">
        ${event.icon}
        <small>ALGIERS · DZ</small>
      </div>

      <div class="event-body">
        <span class="event-date">${escapeHTML(event.dateLabel)}</span>
        <h3>${escapeHTML(event.title)}</h3>
        <div class="event-meta">
          <div>⌖ ${escapeHTML(event.place)}</div>
          <div>✳ ${escapeHTML(event.description)}</div>
        </div>

        <span class="event-price">${escapeHTML(event.price)}</span>

        <div class="countdown" data-countdown="${event.id}">
          ${getCountdown(event.date, event.endDate)}
        </div>

        <div class="event-actions">
          <button class="small-button" data-details="${event.id}">
            ${t("details")}
          </button>

          ${hasCoordinates ? `
            <button class="small-button" data-find-map="${event.id}">
              Find on map
            </button>
          ` : ""}

          <button class="heart-button ${saved ? "saved" : ""}"
            data-save="${event.id}" aria-label="${t("save")}">
            ${saved ? "♥" : "♡"}
          </button>
        </div>      </div>
    </article>
  `;
}
function renderEvents() {
  const search = ($("#eventSearch")?.value || "").toLowerCase().trim();
  const category = $("#eventCategory")?.value || "all";

  const now = Date.now();

const filtered = events.filter(event => {
  const end = new Date(event.endDate || event.date).getTime();

  const isNotEnded = !Number.isNaN(end) && now <= end;

  const matchesSearch =
    `${event.title} ${event.place} ${event.description}`
      .toLowerCase()
      .includes(search);

  const matchesCategory =
    category === "all" || event.category === category;

  return isNotEnded && matchesSearch && matchesCategory;
});

  $("#eventsGrid").innerHTML = filtered.map(eventCard).join("");

  $("#eventCount").textContent =
    `${filtered.length} ${t("eventCount")}`;

  updateCountdowns();
}
function updateCountdowns() {
  document.querySelectorAll("[data-countdown]").forEach(element => {
    const event = events.find(
      item => String(item.id) === String(element.dataset.countdown)
    );

    if (event) {
      element.textContent = getCountdown(event.date, event.endDate);
    }
  });
}
function renderSaved() {
  const chosen = events.filter(event =>
    savedEvents.includes(event.id)
  );

  $("#savedGrid").innerHTML = chosen.map(eventCard).join("");
  $("#emptySaved").hidden = chosen.length > 0;
}

/* 7. EVENT DETAILS */

function showEventDetails(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;

  const destination =
    typeof event.lat === "number" && typeof event.lng === "number"
      ? `${event.lat},${event.lng}`
      : `${event.place}, Algiers`;

  const directionsBase =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(destination);

  const walkingURL = directionsBase + "&travelmode=walking";
  const cyclingURL = directionsBase + "&travelmode=bicycling";
  const drivingURL = directionsBase + "&travelmode=driving";

  $("#modalContent").innerHTML = `
    <span class="eyebrow">${t("eventInAlgiers")}</span>
    <h2>${escapeHTML(event.title)}</h2>
    <p><strong>${t("date")}</strong> ${escapeHTML(event.dateLabel)}</p>
    <p><strong>${t("place")}</strong> ${escapeHTML(event.place)}</p>
    <p>${escapeHTML(event.description)}</p>
    <p><strong>${t("admission")}</strong> ${escapeHTML(event.price)}</p>

    <div class="countdown">
      ${getCountdown(event.date, event.endDate)}
    </div>

    <div class="event-directions">
      <h3>Find your way there</h3>
      <p>Choose how you'd like to travel:</p>

      <div class="directions-options">
        <a href="${walkingURL}" target="_blank" rel="noopener noreferrer">
          Walking ↗
        </a>
        <a href="${cyclingURL}" target="_blank" rel="noopener noreferrer">
          Cycling ↗
        </a>
        <a href="${drivingURL}" target="_blank" rel="noopener noreferrer">
          Driving ↗
        </a>
      </div>

      <p class="form-footnote">
        Google Maps will calculate your route, distance and estimated travel time.
      </p>
    </div>

    <a class="modal-source"
       href="${escapeHTML(event.source)}"
       target="_blank"
       rel="noopener noreferrer">
      ${t("checkSource")}
    </a>

    <p class="form-footnote">${t("confirmEvent")}</p>
  `;

  $("#eventModal").classList.add("open");
}

function closeModal() {
  $("#eventModal").classList.remove("open");
}



/* =========================================================
   SECTION 8 — COMMUNITY PLANS
========================================================= */

// Load published community activities from Supabase
async function renderCommunityPlans() {
  const grid = $("#communityGrid");
  const emptyMessage = $("#emptyPlans");

  if (!grid || !emptyMessage) return;

  const { data, error } = await wkSupabase
    .from("activities")
    .select("*")
    .eq("activity_type", "community")
    .eq("status", "published")
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Could not load community plans:", error);
    grid.innerHTML = "";
    emptyMessage.hidden = false;
    return;
  }

  if (!data || data.length === 0) {
    communityPlans = [];
    grid.innerHTML = "";
    emptyMessage.hidden = false;
    return;
  }

  // Get the logged-in user's registrations and tickets
  const { data: { user } } = await wkSupabase.auth.getUser();

  let myRegistrations = [];
  let myTickets = [];

  if (user) {
    // Load the user's QR tickets
    const { data: tickets, error: ticketError } =
      await wkSupabase
        .from("activity_tickets")
        .select("activity_id, token, checked_in_at")
        .eq("user_id", user.id);

    if (ticketError) {
      console.error("Could not load your tickets:", ticketError);
    } else {
      myTickets = tickets || [];
    }

    // Load the user's active registrations
    const { data: registrations, error: registrationError } =
      await wkSupabase
        .from("registrations")
        .select("activity_id, status")
        .eq("user_id", user.id)
        .in("status", ["accepted", "requested"]);

    if (registrationError) {
      console.error(
        "Could not load your registrations:",
        registrationError
      );
    } else {
      myRegistrations = registrations || [];
    }
  }

  // Retrieve the seat count for each activity
  const plansWithSeats = await Promise.all(
    data.map(async activity => {
      const { data: seatData, error: seatError } =
        await wkSupabase.rpc("get_activity_seat_count", {
          p_activity_id: activity.id
        });

      if (seatError) {
        console.error("Could not load seat count:", seatError);
      }

      const seatInfo = seatData?.[0] || null;
      const start = new Date(activity.start_at);

      const myRegistration = myRegistrations.find(
        registration => registration.activity_id === activity.id
      );

      const myTicket = myTickets.find(
        ticket => ticket.activity_id === activity.id
      );

      return {
        id: activity.id,
        title: activity.title,
        description: activity.description,
        category: activity.category,
        date: start.toLocaleDateString(),
        time: start.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        }),
        place: activity.venue,
        address: activity.address,
        cost: activity.price_label,
        spots: seatInfo?.capacity ?? null,
        acceptedCount: Number(seatInfo?.accepted_count ?? 0),
        seatCountAvailable: !seatError && !!seatInfo,
        organizer: "WESH KAYEN member",
        participationMode: activity.participation_mode,
        myRegistrationStatus: myRegistration?.status || null,
        myTicket: myTicket || null
      };
    })
  );

  communityPlans = plansWithSeats;

  emptyMessage.hidden = true;

  grid.innerHTML = communityPlans.map(plan => {
    const costLabel =
      plan.cost === "Free" ? t("free") : t("paid");

    // Seat availability display
    let seatDisplay = "";

    if (!plan.seatCountAvailable) {
      seatDisplay = `
        <div class="seat-info">
          Seat information unavailable
        </div>
      `;
    } else if (plan.spots === null) {
      seatDisplay = `
        <div class="seat-info">
          ${plan.acceptedCount} registered · No seat limit
        </div>
      `;
    } else {
      const capacity = Math.max(0, plan.spots);
      const taken = Math.min(plan.acceptedCount, capacity);
      const remaining = Math.max(
        0,
        capacity - plan.acceptedCount
      );

      const percentage = capacity > 0
        ? Math.min(100, (taken / capacity) * 100)
        : 0;

      seatDisplay = `
        <div class="seat-info">
          <div class="seat-label">
            <span>Seats taken</span>
            <span>${taken} / ${capacity}</span>
          </div>

          <div
            class="seat-progress"
            role="progressbar"
            aria-label="Seats occupied"
            aria-valuemin="0"
            aria-valuemax="${capacity}"
            aria-valuenow="${taken}"
          >
            <div
              class="seat-progress-fill"
              style="width: ${percentage}%"
            ></div>
          </div>

          <small>
            ${remaining} seats remaining
          </small>
        </div>
      `;
    }

    // Choose the appropriate registration button
    let actionButton = "";

    if (plan.myRegistrationStatus === "accepted") {
      actionButton = `
        <button
          class="small-button"
          data-ticket-toggle="${escapeHTML(plan.id)}"
          type="button"
        >
          View QR ticket
        </button>

        <div
          class="qr-ticket"
          id="ticket-${escapeHTML(plan.id)}"
          hidden
        >
          <p>Show this QR code to the activity organizer.</p>
          <div class="qr-code"></div>
          <small>Keep your ticket private.</small>
        </div>

        <button
          class="small-button"
          data-cancel="${escapeHTML(plan.id)}"
          type="button"
        >
          Cancel registration
        </button>
      `;
    } else if (plan.myRegistrationStatus === "requested") {
      actionButton = `
        <button
          class="small-button"
          data-cancel="${escapeHTML(plan.id)}"
          type="button"
        >
          Cancel request
        </button>
      `;
    } else if (plan.participationMode === "invite_only") {
      actionButton = `
        <p class="registration-note">
          Invitation required
        </p>
      `;
    } else {
      actionButton = `
        <button
          class="small-button"
          data-join="${escapeHTML(plan.id)}"
          type="button"
        >
          ${t("join")}
        </button>
      `;
    }

    return `
      <article class="community-card">
        <span class="plan-tag">
          ${t("planTag")} · ${escapeHTML(costLabel)}
        </span>

        <h4>${escapeHTML(plan.title)}</h4>

        <p>${escapeHTML(plan.description || "")}</p>

        <div class="plan-details">
          <div>
            ▦ ${escapeHTML(plan.date)} ·
            ${escapeHTML(plan.time)}
          </div>

          <div>
            ⌖ ${escapeHTML(plan.place || "")}
          </div>

          <div>
            ⌖ ${escapeHTML(plan.address || "")}
          </div>

          <div>
            ${t("organisedBy")}
            ${escapeHTML(plan.organizer)}
          </div>
        </div>

        ${seatDisplay}

        ${actionButton}
      </article>
    `;
  }).join("");
}


// Create a new community activity
async function createPlan(event) {
  event.preventDefault();

  const { data: { user }, error: authError } =
    await wkSupabase.auth.getUser();

  if (authError || !user) {
    alert("Please log in to create an activity.");
    return;
  }

  const title = $("#planTitle")?.value.trim();
  const description = $("#planDescription")?.value.trim();
  const date = $("#planDate")?.value;
  const time = $("#planTime")?.value;
  const place = $("#planPlace")?.value.trim();
  const address = $("#planAddress")?.value.trim();
  const cost = $("#planCost")?.value || "Free";
  const spots = Number($("#planSpots")?.value);
  const requirements = $("#planRequirements")?.value.trim();

  if (!title || !description || !date || !time || !place || !address) {
    alert("Please complete all required fields.");
    return;
  }

  if (!Number.isInteger(spots) || spots < 1) {
    alert("Please enter a valid activity capacity.");
    return;
  }

  const startAt = new Date(`${date}T${time}`);

  if (Number.isNaN(startAt.getTime())) {
    alert("Please enter a valid date and time.");
    return;
  }

  if (startAt <= new Date()) {
    alert("Please choose a future date and time.");
    return;
  }

  const fullDescription = requirements
    ? `${description}\n\nRequirements: ${requirements}`
    : description;

  const { error } = await wkSupabase
    .from("activities")
    .insert({
      organizer_id: user.id,
      activity_type: "community",
      title: title,
      description: fullDescription,
      start_at: startAt.toISOString(),
      venue: place,
      address: address,
      price_label: cost,
      participation_mode: "open",
      capacity: spots,
      status: "published"
    });

  if (error) {
    console.error("Could not create activity:", error);
    alert("Could not create activity: " + error.message);
    return;
  }

  alert("Your activity has been created!");

  $("#planForm")?.reset();

  await renderCommunityPlans();
}


// Join a community activity
async function joinPlan(id) {
  const { data: { user }, error: authError } =
    await wkSupabase.auth.getUser();

  if (authError || !user) {
    alert("Please log in before joining an activity.");
    return;
  }

  const { data, error } = await wkSupabase.rpc(
    "register_for_activity",
    {
      p_activity_id: id
    }
  );

  if (error) {
    console.error("Registration failed:", error);
    alert("Registration failed: " + error.message);
    return;
  }

  console.log("Registration result:", data);

  alert("Your registration has been processed!");

  await renderCommunityPlans();
}


// Cancel a community registration
async function cancelPlan(id) {
  const confirmed = confirm(
    "Are you sure you want to cancel your registration?"
  );

  if (!confirmed) return;

  const { data, error } = await wkSupabase.rpc(
    "cancel_activity_registration",
    {
      p_activity_id: id
    }
  );

  if (error) {
    console.error("Cancellation failed:", error);
    alert("Could not cancel registration: " + error.message);
    return;
  }

  console.log("Cancellation result:", data);

  alert("Your registration has been cancelled.");

  await renderCommunityPlans();
}




  

/* 9. STATIC PAGE TRANSLATIONS */

function setText(selector, value) {
  const element = $(selector);
  if (element && value !== undefined) element.textContent = value;
}

function setHTML(selector, value) {
  const element = $(selector);
  if (element && value !== undefined) element.innerHTML = value;
}

function setPlaceholder(selector, value) {
  const element = $(selector);
  if (element && value !== undefined) element.placeholder = value;
}

function applyStaticTranslations() {
  const pairs = [
    [".hero-kicker", "heroKicker"],
    [".hero-intro, .hero-text, .hero-description", "heroText"],
    [".intro-row .eyebrow", "introEyebrow"],
    [".intro-row h2", "introTitle"],
    [".intro-row p", "introText"],
    [".events-section .eyebrow", "eventsEyebrow"],
    [".events-section h2", "eventsTitle"],
    [".source-note", "sourceNote"],
    [".community-intro .eyebrow", "communityEyebrow"],
    [".community-intro h2", "communityTitle"],
    [".community-intro p", "communityIntro"],
    [".community-stamp", "communityStamp"],
    [".community-board-heading h3", "boardTitle"],
    [".how-title .eyebrow", "howEyebrow"],
    [".how-title h2", "howTitle"],
    [".how-title p", "howIntro"],
    [".map-section .eyebrow", "mapEyebrow"],
    [".map-section h2", "mapTitle"],
    [".map-caption", "mapCaption"],
    [".saved-section .eyebrow", "savedEyebrow"],
    [".saved-section h2", "savedTitle"],
    [".saved-section > p", "savedIntro"],
    [".faq-title .eyebrow", "faqEyebrow"],
    [".faq-title h2", "faqTitle"],
    [".faq-title p", "faqIntro"],
    [".contact-paper .eyebrow", "contactEyebrow"],
    [".contact-paper h2", "contactTitle"],
    [".contact-paper > p", "contactIntro"],
    [".contact-disclaimer", "contactDisclaimer"],
    [".footer-brand", "footerText"],
    ["footer small", "footerSmall"],
    ["footer a:last-of-type", "backTop"]
  ];

  pairs.forEach(([selector, key]) => {
    const element = $(selector);
    if (!element) return;

    if (["introTitle", "communityTitle", "howTitle", "faqTitle"].includes(key)) {
      setHTML(selector, t(key));
    } else {
      setText(selector, t(key));
    }
  });

  // Buttons and form headings
  setText("#showPlanForm", t("createPlan"));
  setText("#closePlanForm", "×");
  setText(".create-plan-paper .eyebrow", t("createHeading"));
  setText(".create-plan-paper h3", t("createSubheading"));
  setText(".community-board-heading .hand-note", t("gotPlan"));

  // Search field and category menu
  setPlaceholder("#eventSearch", t("eventSearch"));

  const categorySelect = $("#eventCategory");
  if (categorySelect) {
    const categoryLabels = {
      all: "allCategories",
      music: "music",
      culture: "culture",
      business: "business",
      tech: "tech"
    };

    Array.from(categorySelect.options).forEach(option => {
      const key = categoryLabels[option.value];
      if (key) option.textContent = t(key);
    });
  }

  // Community form labels
  const formLabels = {
    planTitle: "planQuestion",
    planDescription: "planDescription",
    planDate: "planDate",
    planTime: "planTime",
    planPlace: "planPlace",
    planRequirements: "planRequirements",
    planCost: "planCost",
    planSpots: "planSpots",
    planOrganizer: "planOrganizer"
  };

  Object.entries(formLabels).forEach(([id, key]) => {
    const label = document.querySelector(`label[for="${id}"]`);
    if (label) label.textContent = t(key);
  });

  const costSelect = $("#planCost");
  if (costSelect) {
    Array.from(costSelect.options).forEach(option => {
      if (option.value === "Free") option.textContent = t("free");
      if (option.value === "Paid") option.textContent = t("paid");
    });
  }

  setText("#planForm button[type='submit']", t("publishPlan"));
  setText(".form-footnote", t("planFootnote"));

  // How-to steps
  const stepTitles = ["step1Title", "step2Title", "step3Title", "step4Title"];
  const stepTexts = ["step1Text", "step2Text", "step3Text", "step4Text"];

  document.querySelectorAll(".how-step h3").forEach((element, index) => {
    if (stepTitles[index]) element.textContent = t(stepTitles[index]);
  });

  document.querySelectorAll(".how-step p").forEach((element, index) => {
    if (stepTexts[index]) element.textContent = t(stepTexts[index]);
  });

  setText(".how-section > a", t("makePlanCta"));

  // FAQ questions and answers
  const faqQuestions = ["faq1q", "faq2q", "faq3q", "faq4q", "faq5q", "faq6q"];
  const faqAnswers = ["faq1a", "faq2a", "faq3a", "faq4a", "faq5a", "faq6a"];

  document.querySelectorAll(".faq-list details summary").forEach((element, index) => {
    if (faqQuestions[index]) element.textContent = t(faqQuestions[index]);
  });

  document.querySelectorAll(".faq-list details p").forEach((element, index) => {
    if (faqAnswers[index]) element.textContent = t(faqAnswers[index]);
  });
  setHTML(".contact-decoration", t("contactDecoration"));
}
function applyDashboardTranslations() {
  const setText = (selector, key) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = t(key);
  };

  setText("#dashboardProfileForm button[type='submit']", "profileSaveChanges");

  setText("#profilePage a[href='#overview']", "profileOverview");
  setText("#profilePage a[href='#interests']", "profileInterests");
  setText("#profilePage a[href='#myActivities']", "profileMyActivities");
  setText("#profilePage a[href='#organised']", "profileOrganised");
  setText("#profilePage a[href='#notifications']", "profileNotifications");
  setText("#profilePage a[href='#gallery']", "profileGallery");
  setText("#profilePage a[href='#savedEvents']", "profileSavedEvents");
  setText("#profilePage a[href='#wishlist']", "profileWishlist");
  setText("#profilePage a[href='#editProfile']", "profileEdit");

  setText("label[for='editDisplayName']", "profileDisplayName");
  setText("label[for='editBio']", "profileBio");
  setText("label[for='profileVisibility']", "profileVisibility");
  setText("label[for='showInterests']", "profileShowInterests");
  setText("label[for='showActivities']", "profileShowActivities");
  setText("label[for='avatarUpload']", "profileUploadAvatar");
  setText("label[for='galleryUpload']", "profileUploadGallery");
    setText(".dashboard-welcome .eyebrow", "profileEyebrow");
  setText(".dashboard-welcome p", "profileWelcomeText");

  setText(".dashboard-profile-info .eyebrow", "profileYourProfile");
  setText(".upload-avatar-button", "profileChangePicture");

  setText(".dashboard-section#overview .eyebrow", "profileOverviewEyebrow");
  setText(".dashboard-section#overview h2", "profileOverviewHeading");

  setText(".dashboard-nav a[href='#editProfile']", "profileSettings");
  setText(".dashboard-nav a[href='#gallery']", "profilePhotoGallery");
    const welcomeHeading = document.querySelector(".dashboard-welcome h1");

  if (welcomeHeading) {
    welcomeHeading.firstChild.textContent = t("profileWelcomeHeading") + " ";
  }
}

/* 10. LANGUAGE SWITCHER */
function applyDashboardTranslations() {
  const setText = (selector, key) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = t(key);
  };

  const setPlaceholder = (selector, key) => {
    const element = document.querySelector(selector);
    if (element) element.placeholder = t(key);
  };
// Overview statistics
setText("#overview .dashboard-stat:nth-child(1) span", "overviewUpcoming");
setText("#overview .dashboard-stat:nth-child(2) span", "profileOrganised");
setText("#overview .dashboard-stat:nth-child(3) span", "overviewAttended");
setText("#overview .dashboard-stat:nth-child(4) span", "overviewSaved");  // Profile navigation
  setText("#profilePage a[href='#overview']", "profileOverview");
  setText("#profilePage a[href='#interests']", "profileInterests");  setText("#profilePage a[href='#myActivities']", "profileMyActivities");
  setText("#profilePage a[href='#organised']", "profileOrganised");
  setText("#profilePage a[href='#notifications']", "profileNotifications");
  setText("#profilePage a[href='#gallery']", "profileGallery");
  setText("#profilePage a[href='#savedEvents']", "profileSavedEvents");
  setText("#profilePage a[href='#wishlist']", "profileWishlist");
  setText("#profilePage a[href='#editProfile']", "profileEdit");

  // Profile editing
  setText("#dashboardProfileForm button[type='submit']", "profileSaveChanges");
  setText("label[for='editDisplayName']", "profileDisplayName");
  setText("label[for='editBio']", "profileBio");
  setText("label[for='profileVisibility']", "profileVisibility");
  setText("label[for='showInterests']", "profileShowInterests");
  setText("label[for='showActivities']", "profileShowActivities");
  setText("label[for='avatarUpload']", "profileUploadAvatar");
  setText("label[for='galleryUpload']", "profileUploadGallery");
  // Profile headings
  setText(".dashboard-welcome .eyebrow", "profileEyebrow");
  setText(".dashboard-welcome p", "profileWelcomeText");
  setText(".dashboard-profile-info .eyebrow", "profileYourProfile");
  setText(".upload-avatar-button", "profileChangePicture");
  setText(".dashboard-section#overview .eyebrow", "profileOverviewEyebrow");
  setText(".dashboard-section#overview h2", "profileOverviewHeading");
  setText(".dashboard-nav a[href='#editProfile']", "profileSettings");
  setText(".dashboard-nav a[href='#gallery']", "profilePhotoGallery");

  const welcomeHeading = document.querySelector(".dashboard-welcome h1");
  if (welcomeHeading && welcomeHeading.firstChild) {    welcomeHeading.firstChild.textContent =      t("profileWelcomeHeading") + " ";

      // My activities
  setText("#myActivities .section-heading .eyebrow", "myActivitiesEyebrow");
  setText("#myActivities .section-heading h2", "myActivitiesHeading");

  setText("#myActivities .dashboard-tabs a[href='#upcomingActivities']", "myActivitiesUpcomingTab");
  setText("#myActivities .dashboard-tabs a[href='#pendingActivities']", "myActivitiesPendingTab");
  setText("#myActivities .dashboard-tabs a[href='#pastActivities']", "myActivitiesPastTab");

  setText("#upcomingActivities h3", "myActivitiesUpcomingHeading");
  setText("#upcomingActivityList p", "myActivitiesUpcomingEmpty");

  setText("#pendingActivities h3", "myActivitiesPendingHeading");
  setText("#pendingActivityList p", "myActivitiesPendingEmpty");
  setText("#pastActivities h3", "myActivitiesPastHeading");
  setText("#pastActivityList p", "myActivitiesPastEmpty");

      // Organised activities
  setText("#organised .section-heading .eyebrow", "organisedEyebrow");
  setText("#organised .section-heading h2", "organisedHeading");
  setText("#organised .dashboard-text-link", "organisedCreatePlan");
  setText("#organisedActivityList p", "organisedEmpty");

      // Notifications
  setText("#notifications .section-heading .eyebrow", "notificationsEyebrow");
  setText("#notifications .section-heading h2", "notificationsHeading");
  setText("#unreadNotificationCount", "notificationsUnread");
  setText("#notificationList p", "notificationsEmpty");

      // Photo gallery
  setText("#gallery .section-heading .eyebrow", "galleryEyebrow");
  setText("#gallery .section-heading h2", "galleryHeading");
  setText("#gallery .dashboard-content-card > p:first-child", "galleryDescription");
  setText("#gallery label[for='galleryUpload']", "galleryAdd");
  setText("#profileGallery p", "galleryEmpty");
  setText("#gallery .form-footnote", "galleryPrivacy");

      // Saved events
  setText("#savedEvents .section-heading .eyebrow", "savedEventsEyebrow");
  setText("#savedEvents .section-heading h2", "savedEventsHeading");
  setText("#dashboardSavedEvents p", "savedEventsEmpty");

     // Wishlist
setText("#wishlist .section-heading .eyebrow", "wishlistEyebrow");
setText("#wishlist .section-heading h2", "wishlistHeading");

setText(".wishlist-intro", "wishlistIntro");
setText(".wishlist-create h3", "wishlistCreateHeading");
setText(".wishlist-results h3", "wishlistCommunityHeading");

setText("label[for='wishTitle']", "wishlistTitleLabel");
setText("label[for='wishDescription']", "wishlistDescriptionLabel");
setText("label[for='wishCategory']", "wishlistCategoryLabel");
setText("label[for='wishLocation']", "wishlistLocationLabel");

setPlaceholder("#wishTitle", "wishlistTitlePlaceholder");
setPlaceholder("#wishDescription", "wishlistDescriptionPlaceholder");
setPlaceholder("#wishLocation", "wishlistLocationPlaceholder");

setText("#wishSubmitButton", "wishlistPublish");
setText("#wishCancelEdit", "wishlistCancel");


     // Edit profile
  setText("#editProfile .section-heading .eyebrow", "editProfileEyebrow");
  setText("#editProfile .section-heading h2", "editProfileHeading");
  setText("label[for='editBio']", "editProfileAbout");

  setPlaceholder("#editDisplayName", "editProfileNamePlaceholder");
  setPlaceholder("#editBio", "editProfileBioPlaceholder");

  setText("#profileVisibility option[value='public']", "editProfilePublic");
  setText("#profileVisibility option[value='private']", "editProfilePrivate");

  setText("label[for='showInterests']", "editProfileShowInterests");
  setText("label[for='showActivities']", "editProfileShowActivities");

  setText("#dashboardProfileForm button[type='submit']", "editProfileSave");
  setText(".dashboard-back-link a", "dashboardBack");     
  }
  

  // Interests
  setText("#interests .section-heading h2", "profileInterests");
  setText("#interests .interests-manager > h3", "interestsFollowing");
  setText("#interests .interests-manager > .form-footnote", "interestsIntro");
  setText("#interests .interest-search-area h3", "interestsExplore");
  setText("#interests .interest-create-area h3", "interestsCreateHeading");
  setText("#interests .interest-create-area > p", "interestsCreateText");
  setText("#createInterestForm button", "interestsCreateButton");

  setPlaceholder("#interestSearch", "interestsSearch");
  setPlaceholder("#customInterestName", "interestsCreatePlaceholder");
}
function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "fr";

  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = selectedLanguage === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("arabic-layout", selectedLanguage === "ar");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[selectedLanguage][key] !== undefined) {
      element.innerHTML = translations[selectedLanguage][key];
    }
  });

  applyStaticTranslations();
applyDashboardTranslations();
  
renderEvents();
  renderSaved();
  renderCommunityPlans();

  const openModal = $("#eventModal")?.classList.contains("open");

  if (openModal) {
    const title = $("#modalContent h2")?.textContent;
    const event = events.find(item => item.title === title);

    if (event) showEventDetails(event.id);
  }
}

$("#languageSelect").addEventListener("change", event => {
  setLanguage(event.target.value);
});


/* 11. MENU */

$("#menuButton").addEventListener("click", () => {
  $("#menuButton").classList.toggle("active");
  $("#menuPanel").classList.toggle("open");
});

$("#menuPanel").querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    $("#menuButton").classList.remove("active");
    $("#menuPanel").classList.remove("open");
  });
});


/* 12. FORM BUTTONS */

$("#showPlanForm").addEventListener("click", () => {
  $("#planForm").hidden = false;
  $("#planForm").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

$("#closePlanForm").addEventListener("click", () => {
  $("#planForm").hidden = true;
});

$("#planForm").addEventListener("submit", createPlan);



/* =========================================================
   SECTION 13 — EVENT BUTTONS
========================================================= */

$("#eventSearch").addEventListener("input", renderEvents);
$("#eventCategory").addEventListener("change", renderEvents);

document.addEventListener("click", event => {
  const target = event.target;

  if (!target.closest) return;

  const saveButton = target.closest("[data-save]");
  const detailButton = target.closest("[data-details]");
  const joinButton = target.closest("[data-join]");
  const cancelButton = target.closest("[data-cancel]");
const ticketButton = target.closest("[data-ticket-toggle]");
  if (saveButton) {
    saveEvent(saveButton.dataset.save);
  }

  if (detailButton) {
    showEventDetails(detailButton.dataset.details);
  }

  if (joinButton && !joinButton.disabled) {
    joinPlan(joinButton.dataset.join);
  }

  if (cancelButton && !cancelButton.disabled) {
    cancelPlan(cancelButton.dataset.cancel);
  }
  if (ticketButton) {
  const activityId = ticketButton.dataset.ticketToggle;

  const plan = communityPlans.find(
    item => item.id === activityId
  );

  const ticketBox = document.getElementById(
    `ticket-${activityId}`
  );

  const qrContainer = ticketBox?.querySelector(".qr-code");

if (!plan?.myTicket || !ticketBox || !qrContainer) {
  alert(
    "Ticket: " + (plan?.myTicket ? "FOUND" : "MISSING") +
    "\nTicket box: " + (ticketBox ? "FOUND" : "MISSING") +
    "\nQR container: " + (qrContainer ? "FOUND" : "MISSING")
  );
  return;
}
  ticketBox.hidden = !ticketBox.hidden;

  if (!ticketBox.hidden && !qrContainer.hasChildNodes()) {
    new QRCode(qrContainer, {
      text: plan.myTicket.token,
      width: 180,
      height: 180,
      correctLevel: QRCode.CorrectLevel.H
    });
  }
  }
});

$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", closeModal);




/* 14. MAP */

let map;
let mapMarkers = [];

function setupMap() {
  const mapElement = $("#map");

  if (!mapElement) return;

  if (!window.L) {
    mapElement.textContent = t("mapError");
    return;
  }

  // Avoid initializing the map more than once.
  if (map) {
    map.invalidateSize();
    return;
  }

  map = L.map(mapElement).setView([36.7538, 3.0588], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);

  events.forEach(event => {
    if (
      typeof event.lat !== "number" ||
      typeof event.lng !== "number"
    ) return;

    const directionsURL =
      `https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}`;

    const marker = L.marker([event.lat, event.lng])
      .addTo(map)
      .bindPopup(`
  <div class="map-popup">
    <strong>${escapeHTML(event.title)}</strong>
    <p>${escapeHTML(event.place)}</p>

    <div class="directions-options">
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}&travelmode=walking"
        target="_blank"
        rel="noopener noreferrer"
      >        Walking ↗
      </a>

      <a
        href="https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}&travelmode=bicycling"
        target="_blank"
        rel="noopener noreferrer"
      >
        Cycling ↗
      </a>

      <a
        href="https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}&travelmode=driving"
        target="_blank"
        rel="noopener noreferrer"
      >
        Driving ↗
      </a>
    </div>
  </div>
`);


    mapMarkers.push({
  eventId: event.id,
  marker: marker
});

}); // Closes events.forEach()

setTimeout(() => {
  map.invalidateSize();
}, 300);

} // Closes setupMap()

document.addEventListener("click", event => {
  const button = event.target.closest("[data-find-map]");
  if (!button) return;

  const eventId = button.dataset.findMap;

  const markerData = mapMarkers.find(
    item => String(item.eventId) === String(eventId)
  );

  if (!markerData) {
    console.warn("No map marker found for event:", eventId);
    return;
  }

  const mapSection = document.querySelector("#mapSection");

  mapSection?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  setTimeout(() => {
    map.invalidateSize();

    map.setView(
      markerData.marker.getLatLng(),
      16,
      { animate: true }
    );

    markerData.marker.openPopup();
  }, 400);
});


/* 15. START EVERYTHING */

renderEvents();
renderSaved();
renderCommunityPlans();

setLanguage($("#languageSelect").value || "fr");

setupMap();

setInterval(updateCountdowns, 1000);

// Set today's date as the earliest selectable date
const today = new Date();

const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

$("#planDate").min = localToday;



/* 16. ARABIC LAYOUT SUPPORT */

if (!document.querySelector("#wk-arabic-style")) {
  const arabicStyle = document.createElement("style");
  arabicStyle.id = "wk-arabic-style";
  arabicStyle.textContent = `
    html[dir="rtl"] .event-body,
    html[dir="rtl"] .community-card,
    html[dir="rtl"] .plan-form,
    html[dir="rtl"] .faq-list,
    html[dir="rtl"] .contact-paper {
      text-align: right;
    }

    html[dir="rtl"] input,
    html[dir="rtl"] textarea,
    html[dir="rtl"] select {
      text-align: right;
    }

    html[dir="rtl"] .event-meta,
    html[dir="rtl"] .plan-details {
      direction: rtl;
    }
  `;
  document.head.appendChild(arabicStyle);
}
/* =========================================
   17. SUPABASE AUTHENTICATION
========================================= */

const accountModal = $("#accountModal");
const signupForm = $("#signupForm");
const loginForm = $("#loginForm");
const accountMessage = $("#accountMessage");

let currentUser = null;

function showAccountMessage(message, isError = false) {
  if (!accountMessage) return;

  accountMessage.textContent = message;
  accountMessage.style.color = isError ? "var(--red)" : "var(--teal)";
}

function updateAccountHeader(user) {
  currentUser = user || null;

  const loginButton = $("#loginButton");
  const signupButton = $("#signupButton");
  const accountUser = $("#accountUser");
  const logoutButton = $("#logoutButton");

  if (currentUser) {
    const username =
      currentUser.user_metadata?.username ||
      currentUser.email ||
      "My account";

    if (loginButton) loginButton.hidden = true;
    if (signupButton) signupButton.hidden = true;

    if (accountUser) {
      accountUser.textContent = username;
      accountUser.hidden = false;
    }

    if (logoutButton) logoutButton.hidden = false;
  } else {
    if (loginButton) loginButton.hidden = false;
    if (signupButton) signupButton.hidden = false;
    if (accountUser) accountUser.hidden = true;
    if (logoutButton) logoutButton.hidden = true;
  }
}

function openAccountModal(mode) {
  if (!accountModal) return;

  accountModal.classList.add("open");
  showAccountMessage("");

  const isSignup = mode === "signup";

  if (signupForm) signupForm.hidden = !isSignup;
  if (loginForm) loginForm.hidden = isSignup;

  const heading = $("#accountHeading");
  const description = $("#accountDescription");
  const switchButton = $("#accountSwitch");

  if (heading) {
    heading.textContent = isSignup ? "Create your account" : "Welcome back";
  }

  if (description) {
    description.textContent = isSignup
      ? "Join the WESH KAYEN? community."
      : "Sign in to your WESH KAYEN? account.";
  }

  if (switchButton) {
    switchButton.textContent = isSignup
      ? "Already have an account? Sign in"
      : "New here? Create an account";
  }
}

function closeAccountModal() {
  if (accountModal) {
    accountModal.classList.remove("open");
  }

  showAccountMessage("");
}

// Open the account forms.
$("#signupButton")?.addEventListener("click", () => {
  openAccountModal("signup");
});

$("#loginButton")?.addEventListener("click", () => {
  openAccountModal("login");
});

// Close the account window.
$("#accountClose")?.addEventListener("click", closeAccountModal);
$("#accountBackdrop")?.addEventListener("click", closeAccountModal);

// Switch between signup and login.
$("#accountSwitch")?.addEventListener("click", () => {
  const signupIsVisible = signupForm && !signupForm.hidden;

  openAccountModal(signupIsVisible ? "login" : "signup");
});

// Create an account.
signupForm?.addEventListener("submit", async event => {
  event.preventDefault();
  showAccountMessage("Creating your account...");

  const username = $("#signupUsername").value.trim();
  const email = $("#signupEmail").value.trim();
  const password = $("#signupPassword").value;

  if (!username || !email || !password) {
    showAccountMessage("Please complete all fields.", true);
    return;
  }

  if (username.length < 3) {
    showAccountMessage("Your username must have at least 3 characters.", true);
    return;
  }

  if (password.length < 8) {
    showAccountMessage("Your password must have at least 8 characters.", true);
    return;
  }

  const { data, error } = await wkSupabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: username
      }
    }
  });

  if (error) {
    showAccountMessage(error.message, true);
    return;
  }

  if (data.session) {
    updateAccountHeader(data.user);
    closeAccountModal();
    signupForm.reset();
    alert("Your account has been created!");
  } else {
    showAccountMessage(
      "Account created! Please check your email and confirm your address before signing in."
    );
    signupForm.reset();
  }
});

// Sign in.
loginForm?.addEventListener("submit", async event => {
  event.preventDefault();
  showAccountMessage("Signing you in...");

  const email = $("#loginEmail").value.trim();
  const password = $("#loginPassword").value;

  const { data, error } = await wkSupabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showAccountMessage(error.message, true);
    return;
  }

  updateAccountHeader(data.user);
  closeAccountModal();
  loginForm.reset();
});

// Sign out.
$("#logoutButton")?.addEventListener("click", async () => {
  const { error } = await wkSupabase.auth.signOut();

  if (error) {
    alert("Could not sign out: " + error.message);
    return;
  }

  updateAccountHeader(null);
  alert("You have signed out.");
});

// Restore the existing login session when the page loads.
async function restoreAccountSession() {
  const { data, error } = await wkSupabase.auth.getSession();

  if (error) {
    console.error("Could not restore account session:", error.message);
    return;
  }

  updateAccountHeader(data.session?.user || null);
}

restoreAccountSession();

// Keep the header updated when authentication changes.
wkSupabase.auth.onAuthStateChange((event, session) => {
  updateAccountHeader(session?.user || null);
});

console.log("WESH KAYEN: Account authentication is ready.");
/* PASSWORD VISIBILITY TOGGLE */

document.querySelectorAll(".password-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.password);

    if (!input) return;

    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "🙈" : "👁";
    button.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
  });
});
/* =========================================
   18. PROFILE DASHBOARD
   Supabase profile + activities + notifications
========================================= */

const dashboardPage = $("#profilePage");
const homePage = $("#homePage");

const dashboardSectionIds = [
  "overview",
  "interests",
  "myActivities",
  "organised",
  "notifications",
  "gallery",
  "savedEvents",
  "wishlist",
  "editProfile",
  "upcomingActivities",
  "pendingActivities",
  "pastActivities"
];

let dashboardProfile = null;
let dashboardActivities = [];
let dashboardRegistrations = [];
let dashboardNotifications = [];

function dashboardMessage(message, isError = false) {
  const element = $("#dashboardProfileMessage");
  if (!element) return;

  element.textContent = message;
  element.style.color = isError ? "var(--red)" : "var(--teal)";
}

function dashboardEmpty(message) {
  return `<p class="dashboard-empty">${escapeHTML(message)}</p>`;
}

function dashboardDate(value) {
  if (!value) return "Date not specified";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date not specified";

  return date.toLocaleString(document.documentElement.lang || "en", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

function dashboardActivityCard(activity, extra = "") {
  return `
    <article class="dashboard-activity-card">
      <div>
        <span class="eyebrow">${escapeHTML(activity.category || "ACTIVITY")}</span>
        <h3>${escapeHTML(activity.title || "Untitled activity")}</h3>
        <p>${escapeHTML(activity.description || "No description provided.")}</p>
        <div class="dashboard-activity-meta">
          <span>▦ ${escapeHTML(dashboardDate(activity.start_at))}</span>
          <span>⌖ ${escapeHTML(activity.venue || activity.address || "Location to be confirmed")}</span>
        </div>
      </div>
      ${extra ? `<span class="dashboard-status">${escapeHTML(extra)}</span>` : ""}
    </article>
  `;
}

function dashboardSavedEvents() {
  const container = $("#dashboardSavedEvents");
  if (!container) return;

  const chosen = events.filter(item => savedEvents.includes(item.id));

  container.innerHTML = chosen.length
    ? chosen.map(eventCard).join("")
    : dashboardEmpty("You haven't saved any events yet. Explore the events page and tap the heart to save one.");
}

function dashboardUpdateStats() {
  const now = Date.now();

  const upcoming = dashboardRegistrations.filter(item => {
    const activity = item.activity;
    return activity &&
      ["accepted"].includes(item.status) &&      new Date(activity.start_at).getTime() >= now;
  });

  const pending = dashboardRegistrations.filter(item =>
    item.status === "requested"  );

  const past = dashboardRegistrations.filter(item => {
    const activity = item.activity;
    return activity &&
      new Date(activity.end_at || activity.start_at).getTime() < now;
  });

  const setNumber = (id, number) => {
    const element = $("#" + id);
    if (element) element.textContent = number;
  };

  setNumber("upcomingCount", upcoming.length);
  setNumber("organisedCount", dashboardActivities.length);
  setNumber("attendedCount", past.length);
  setNumber("savedCount", savedEvents.length);
}


function dashboardRenderRegistrations() {
  const upcoming = [];
  const pending = [];
  const past = [];

  dashboardRegistrations.forEach(registration => {
    const activity = registration.activity;
    if (!activity) return;

    const end = new Date(
      activity.end_at || activity.start_at
    ).getTime();

    if (!Number.isNaN(end) && end < Date.now()) {
      past.push(activity);
    } else if (registration.status === "requested") {
      pending.push(activity);
    } else if (registration.status === "accepted") {
      upcoming.push(activity);
    }
  });

  // Add ended activities organised by the current user.
  dashboardActivities.forEach(activity => {
    const end = new Date(
      activity.end_at || activity.start_at
    ).getTime();

    if (
      !Number.isNaN(end) &&
      end < Date.now() &&
      !past.some(item => item.id === activity.id)
    ) {
      past.push(activity);
    }
  });

  const renderList = (id, items, emptyText, status) => {
    const element = $("#" + id);
    if (!element) return;

    element.innerHTML = items.length
      ? items.map(item => dashboardActivityCard(item, status)).join("")
      : dashboardEmpty(emptyText);
  };

  renderList(
    "upcomingActivityList",
    upcoming,
    "No upcoming accepted activities yet.",
    "Accepted"
  );

  renderList(
    "pendingActivityList",
    pending,
    "You have no pending requests.",
    "Awaiting approval"
  );

  renderList(
    "pastActivityList",
    past,
    "Your past activities will appear here.",
    "Past"
  );
}

function dashboardRenderOrganised() {
  const container = $("#organisedActivityList");
  if (!container) return;

  const now = Date.now();

  const activeActivities = dashboardActivities.filter(activity => {
    const end = new Date(
      activity.end_at || activity.start_at
    ).getTime();

    return Number.isNaN(end) || end >= now;
  });

  container.innerHTML = activeActivities.length
    ? activeActivities.map(activity =>
        dashboardActivityCard(activity, activity.status || "Organised")
      ).join("")
    : dashboardEmpty("You haven't organised an upcoming activity yet.");
}


function dashboardRenderNotifications() {
  const container = $("#notificationList");
  if (!container) return;

  const unread = dashboardNotifications.filter(item => !item.read_at).length;

  const count = $("#unreadNotificationCount");  if (count) count.textContent = `${unread} unread`;

  container.innerHTML = dashboardNotifications.length
    ? dashboardNotifications.map(notification => `
        <article class="dashboard-notification ${notification.read_at ? "" : "unread"}">
          <div>
            <h3>${escapeHTML(notification.title || "Notification")}</h3>
            <p>${escapeHTML(notification.body || "")}</p>
            <small>${escapeHTML(dashboardDate(notification.created_at))}</small>
          </div>
          ${notification.read_at ? "" : '<span class="notification-dot" aria-label="Unread"></span>'}
        </article>
      `).join("")
    : dashboardEmpty("You're all caught up. No notifications yet.");
}

async function dashboardLoadProfile() {
  if (!currentUser) return;

  dashboardMessage("Loading your profile...");

  const { data, error } = await wkSupabase
    .from("profiles")
    .select("id, username, display_name, avatar_url, bio")
    .eq("id", currentUser.id)
    .maybeSingle();

  if (error) {
    console.error("Profile loading failed:", error.message);
    dashboardMessage("We couldn't load your profile. Please try again.", true);
    return;
  }

  dashboardProfile = data || {
    id: currentUser.id,
    username: currentUser.user_metadata?.username || "member",
    display_name: currentUser.user_metadata?.username || "Member",
    bio: "",
    avatar_url: null
  };

  const displayName = dashboardProfile.display_name || dashboardProfile.username || "Friend";
  const username = dashboardProfile.username || "member";

  $("#dashboardDisplayName").textContent = displayName;
  $("#dashboardUsername").textContent = "@" + username;
  $("#dashboardBio").textContent =
    dashboardProfile.bio || "Tell the community a little about yourself.";

  $("#editDisplayName").value = dashboardProfile.display_name || "";
  $("#editBio").value = dashboardProfile.bio || "";

  const avatar = $("#dashboardAvatar");
  if (avatar) {
    if (dashboardProfile.avatar_url) {
      avatar.innerHTML = `<img src="${escapeHTML(dashboardProfile.avatar_url)}" alt="Your profile picture">`;
    } else {
      avatar.innerHTML = "<span>✳</span>";
    }
  }

  dashboardMessage("");
}
async function dashboardLoadInterests() {
  const interestList = $("#interestList");
  const availableList = $("#availableInterestList");

  if (!currentUser || !interestList || !availableList) return;

  interestList.innerHTML = "<p>Loading your interests...</p>";
  availableList.innerHTML = "<p>Loading available interests...</p>";

  const { data: tags, error: tagsError } = await wkSupabase
    .from("tags")
    .select("id, name, slug")
    .order("name");

  if (tagsError) {
    console.error("Could not load tags:", tagsError.message);
    availableList.innerHTML = "<p>Couldn't load interests.</p>";
    return;
  }

  const { data: subscriptions, error: subscriptionsError } = await wkSupabase
    .from("user_interests")
    .select("tag_id")
    .eq("user_id", currentUser.id);

  if (subscriptionsError) {
    console.error("Could not load your interests:", subscriptionsError.message);
    interestList.innerHTML = "<p>Couldn't load your interests.</p>";
    return;
  }

  const followedIds = new Set(
    (subscriptions || []).map(item => String(item.tag_id))
  );

  const followedTags = (tags || []).filter(tag =>
    followedIds.has(String(tag.id))
  );

  interestList.innerHTML = followedTags.length
    ? followedTags.map(tag =>
        `<span class="interest-tag">${escapeHTML(tag.name)}</span>`
      ).join("")
    : "<p>You haven't followed any interests yet.</p>";

  availableList.innerHTML = (tags || []).length
    ? tags.map(tag => {
        const isFollowing = followedIds.has(String(tag.id));

        return `
          <button
            type="button"
            class="interest-option"
            data-interest-id="${escapeHTML(tag.id)}"
            data-following="${isFollowing}"
          >
            ${escapeHTML(tag.name)}
            ${isFollowing ? "Following" : "+ Follow"}
          </button>
        `;
      }).join("")
    : "<p>No interests available yet.</p>";
}
$("#availableInterestList")?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-interest-id]");
  if (!button || !currentUser) return;

  const tagId = Number(button.dataset.interestId);
  const isFollowing = button.dataset.following === "true";

  button.disabled = true;

  try {
    if (isFollowing) {
      const { error } = await wkSupabase
        .from("user_interests")
        .delete()
        .eq("user_id", currentUser.id)
        .eq("tag_id", tagId);

      if (error) throw error;
    } else {
      const { error } = await wkSupabase
        .from("user_interests")
        .insert({
          user_id: currentUser.id,
          tag_id: tagId
        });

      if (error) throw error;
    }

    await dashboardLoadInterests();

  } catch (error) {
    console.error("Interest update failed:", error.message);

    const message = $("#interestMessage");
    if (message) {
      message.textContent = "Couldn't update that interest. Please try again.";
    }

    button.disabled = false;
  }
});

$("#createInterestForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser) return;

  const input = $("#customInterestName");
  const message = $("#interestMessage");
  const name = input.value.trim();

  if (name.length < 2 || name.length > 40) {
    message.textContent = "Please enter 2–40 characters.";
    return;
  }

  const button = $("#createInterestForm button");
  button.disabled = true;
  message.textContent = "";

  try {
    // Create a consistent slug for the tag.
    const slug = name.toLowerCase().trim().replace(/\s+/g, "-");

    // Check whether this tag already exists.
    const { data: existingTag, error: lookupError } = await wkSupabase
      .from("tags")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (lookupError) throw lookupError;

    let tagId;

    if (existingTag) {
      tagId = existingTag.id;
    } else {
      // Create a shared custom tag.
      const { data: newTag, error: createError } = await wkSupabase
        .from("tags")
        .insert({
          name,
          slug,
          created_by: currentUser.id,
          is_predefined: false
        })
        .select("id")
        .single();

      if (createError) throw createError;

      tagId = newTag.id;
    }

    // Follow the new or existing tag.
    const { error: followError } = await wkSupabase
      .from("user_interests")
      .insert({
        user_id: currentUser.id,
        tag_id: tagId
      });

    if (followError && followError.code !== "23505") {
      throw followError;
    }

    input.value = "";
    message.textContent = t("interestsCreateSuccess");

    await dashboardLoadInterests();

  } catch (error) {
    console.error("Interest creation failed:", error);
    message.textContent = t("interestsUpdateError");
  } finally {
    button.disabled = false;
  }
});

async function dashboardLoadActivities() {
  if (!currentUser) return;

  const [organisedResult, registrationResult] = await Promise.all([
    wkSupabase
      .from("activities")
      .select("id, organizer_id, activity_type, title, description, category, start_at, end_at, venue, address, status")
      .eq("organizer_id", currentUser.id)
      .order("start_at", { ascending: true }),

    wkSupabase
      .from("registrations")
      .select("id, activity_id, user_id, status, created_at")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false })
  ]);

  if (organisedResult.error) {
    console.error("Could not load organised activities:", organisedResult.error.message);
  } else {
    dashboardActivities = organisedResult.data || [];
  }

  if (registrationResult.error) {
    console.error("Could not load registrations:", registrationResult.error.message);
    dashboardRegistrations = [];
  } else {
    const registrations = registrationResult.data || [];

    const activityIds = [...new Set(registrations.map(item => item.activity_id))];

    if (activityIds.length) {
      const { data: activityData, error: activityError } = await wkSupabase
        .from("activities")
        .select("id, title, description, category, start_at, end_at, venue, address, status")
        .in("id", activityIds);

      if (activityError) {
        console.error("Could not load registered activities:", activityError.message);
        dashboardRegistrations = [];
      } else {
        const activityMap = new Map(
          (activityData || []).map(activity => [activity.id, activity])
        );

        dashboardRegistrations = registrations.map(registration => ({
          ...registration,
          activity: activityMap.get(registration.activity_id) || null
        }));
      }
    } else {
      dashboardRegistrations = [];
    }
  }

  dashboardRenderRegistrations();
  dashboardRenderOrganised();
  dashboardUpdateStats();
}

async function dashboardLoadNotifications() {
  if (!currentUser) return;

  const { data, error } = await wkSupabase
    .from("notifications")
    .select("id, title, body, read_at, created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    console.error("Could not load notifications:", error.message);
    dashboardNotifications = [];
  } else {
    dashboardNotifications = data || [];
  }

  dashboardRenderNotifications();
}


// =================================
// PROFILE PHOTO GALLERY
// =================================

async function dashboardLoadGallery() {
  const gallery = $("#profileGallery");

  if (!gallery || !currentUser) return;

  gallery.innerHTML = "<p>Loading your photos...</p>";

  try {
    const { data: files, error } = await wkSupabase.storage
      .from("profile-gallery")
      .list(currentUser.id, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" }
      });

    if (error) throw error;

    const photos = (files || []).filter(file =>
      file.name && file.name !== ".emptyFolderPlaceholder"
    );

    if (!photos.length) {
      gallery.innerHTML = "<p>Your gallery is empty for now.</p>";
      return;
    }

    gallery.innerHTML = "";

    for (const file of photos) {
      const filePath = `${currentUser.id}/${file.name}`;

      const { data, error: urlError } = await wkSupabase.storage
        .from("profile-gallery")
        .createSignedUrl(filePath, 3600);

      if (urlError) {
        console.error("Could not load gallery photo:", urlError);
        continue;
      }

      const card = document.createElement("div");
      card.className = "gallery-photo-card";

      const image = document.createElement("img");
      image.src = data.signedUrl;
      image.alt = "Photo in your gallery";
      image.loading = "lazy";

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "gallery-delete-button";
      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", async () => {
        if (!confirm("Delete this photo from your gallery?")) return;

        deleteButton.disabled = true;

        const { error: deleteError } = await wkSupabase.storage
          .from("profile-gallery")
          .remove([filePath]);

        if (deleteError) {
          console.error("Gallery deletion failed:", deleteError);
          dashboardMessage("Couldn't delete this photo.", true);
          deleteButton.disabled = false;
          return;
        }

        dashboardMessage("Photo deleted.");
        await dashboardLoadGallery();
      });

      card.append(image, deleteButton);
      gallery.appendChild(card);
    }

    if (!gallery.children.length) {
      gallery.innerHTML = "<p>Your photos couldn't be loaded.</p>";
    }

  } catch (error) {
    console.error("Gallery loading error:", error);
    gallery.innerHTML = "<p>Couldn't load your gallery. Please try again.</p>";
  }
}


// Upload gallery photos
$("#galleryUpload")?.addEventListener("change", async event => {
  const input = event.target;
  const files = Array.from(input.files || []);

  if (!files.length) return;

  if (!currentUser) {
    dashboardMessage("Please sign in first.", true);
    input.value = "";
    return;
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  for (const file of files) {
    if (!allowedTypes.includes(file.type)) {
      dashboardMessage("Please select JPG, PNG or WebP images only.", true);
      input.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      dashboardMessage("Each image must be smaller than 5 MB.", true);
      input.value = "";
      return;
    }
  }

  try {
    dashboardMessage("Uploading your photos...");

    for (const file of files) {
      const extension = file.name.split(".").pop().toLowerCase();
      const filePath =
        `${currentUser.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

      const { error } = await wkSupabase.storage
        .from("profile-gallery")
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false
        });

      if (error) throw error;
    }

    dashboardMessage("Your photos have been uploaded!");
    await dashboardLoadGallery();

  } catch (error) {
    console.error("Gallery upload error:", error);
    dashboardMessage(error.message || "Couldn't upload your photos.", true);

  } finally {
    input.value = "";
  }
});

async function loadDashboard() {
  if (!currentUser) {
    openAccountModal("login");
    return;
  }

  dashboardPage.hidden = false;
  homePage.hidden = true;

  dashboardSavedEvents();
  dashboardUpdateStats();

    await Promise.all([
  dashboardLoadProfile(),
  dashboardLoadActivities(),
  dashboardLoadNotifications(),
  dashboardLoadInterests(),
  dashboardLoadGallery()
]);
}

function showHomepage() {
  dashboardPage.hidden = true;
  homePage.hidden = false;

  // Leaflet sometimes needs to recalculate after its parent was hidden.
  if (map) {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

function isDashboardHash(hash) {
  return hash === "#profile" || dashboardSectionIds.includes(hash.slice(1));
}

async function handlePageNavigation() {
  const hash = window.location.hash;

  if (isDashboardHash(hash)) {
    if (!currentUser) {
      showHomepage();
      history.replaceState(null, "", "#home");
      openAccountModal("login");
      return;
    }

    dashboardPage.hidden = false;
    homePage.hidden = true;

    if (hash === "#profile") {
      await loadDashboard();
    } else {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        }), 50);
      }
    }
  } else {
    showHomepage();
  }
}

window.addEventListener("hashchange", handlePageNavigation);

// Profile button and menu link.
$("#profileButton")?.addEventListener("click", event => {
  if (!currentUser) {
    event.preventDefault();
    openAccountModal("login");
  }
});

$("#menuPanel")?.querySelectorAll('a[href="#profile"]').forEach(link => {
  link.addEventListener("click", event => {
    if (!currentUser) {
      event.preventDefault();
      openAccountModal("login");
    }
  });
});

// Keep the dashboard profile button in sync with login state.
const wkOriginalUpdateAccountHeader = updateAccountHeader;

updateAccountHeader = function(user) {
  wkOriginalUpdateAccountHeader(user);

  const profileButton = $("#profileButton");
  if (profileButton) {
    profileButton.hidden = !user;
  }

  if (!user && isDashboardHash(window.location.hash)) {
    showHomepage();
    history.replaceState(null, "", "#home");
  }
};

// Save profile details.
$("#dashboardProfileForm")?.addEventListener("submit", async event => {
  event.preventDefault();

  if (!currentUser) {
    dashboardMessage("Please sign in first.", true);
    return;
  }

  const displayName = $("#editDisplayName").value.trim();
  const bio = $("#editBio").value.trim();

  if (!displayName) {
    dashboardMessage("Please enter a display name.", true);
    return;
  }

  dashboardMessage("Saving your changes...");

  const { data, error } = await wkSupabase
    .from("profiles")
    .update({
      display_name: displayName,
      bio: bio
    })
    .eq("id", currentUser.id)
    .select("id, username, display_name, avatar_url, bio")
    .maybeSingle();

    if (error) {
    console.error("Profile update failed:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
      currentUser: currentUser?.id
    });

    dashboardMessage(
      "Couldn't save: " + error.message +
      (error.code ? " (Code: " + error.code + ")" : ""),
      true
    );
    return;
  }

  dashboardProfile = data || {
    ...dashboardProfile,
    display_name: displayName,
    bio
  };

  $("#dashboardDisplayName").textContent = displayName;
  $("#dashboardBio").textContent = bio || "Tell the community a little about yourself.";

  dashboardMessage("Your profile has been updated!");
});

// Saved events can be refreshed while the dashboard is open.
const wkOriginalSaveEvent = saveEvent;

saveEvent = function(id) {
  wkOriginalSaveEvent(id);

  if (dashboardPage && !dashboardPage.hidden) {
    dashboardSavedEvents();
    dashboardUpdateStats();
  }
};

// Photo uploads need a configured private Storage bucket.
// Do not pretend that selecting a file uploads it.
$("#avatarUpload")?.addEventListener("change", async (event) => {
  const file = event.target.files[0];
    console.log("AVATAR FILE SELECTED:", file);
  if (!file) return;

  if (!currentUser) {
    dashboardMessage("Please log in first.", true);
    event.target.value = "";
    return;
  }

  if (!file.type.startsWith("image/")) {
    dashboardMessage("Please choose an image file.", true);
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    dashboardMessage("Image must be smaller than 5 MB.", true);
    event.target.value = "";
    return;
  }

  dashboardMessage("Uploading picture...");

  try {
    const extension = file.name.split(".").pop().toLowerCase();
    const filePath = `${currentUser.id}/${Date.now()}.${extension}`;

    const { error: uploadError } = await wkSupabase.storage
      .from("Avatars")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { data: publicUrlData } = wkSupabase.storage
      .from("Avatars")
      .getPublicUrl(filePath);

    const avatarUrl = publicUrlData.publicUrl;
    const { error: profileError } = await wkSupabase
      .from("profiles")
      .update({ avatar_url: avatarUrl })
      .eq("id", currentUser.id);

    if (profileError) throw profileError;

    dashboardProfile = {
      ...(dashboardProfile || {}),
      avatar_url: avatarUrl    };

    const avatar = $("#dashboardAvatar");
    if (avatar) {
      avatar.innerHTML = `<img src="${escapeHTML(avatarUrl)}" alt="Your profile picture">`;
    }

    dashboardMessage("Profile picture updated!");
  } catch (error) {
    console.error("Avatar upload error:", error);
    dashboardMessage(error.message || "Could not upload picture.", true);
  } finally {
    event.target.value = "";
  }
});

// The current database does not contain these profile settings yet.
$("#profileVisibility")?.addEventListener("change", () => {
  dashboardMessage("Profile visibility settings aren't connected yet. Your profile details are saved privately in your account.", true);
});

$("#showInterests")?.addEventListener("change", () => {
  dashboardMessage("Interest display settings aren't connected yet.", true);
});

$("#showActivities")?.addEventListener("change", () => {
  dashboardMessage("Activity display settings aren't connected yet.", true);
});

// Interests and wishlist are not connected to a saved preference list yet.
$("#interestList").innerHTML =
  dashboardEmpty("Interest selection hasn't been set up yet.");

$("#wishlistList").innerHTML =  dashboardEmpty("Your wishlist feature is coming soon.");

// Initial page state.
if (window.location.hash === "#profile" || isDashboardHash(window.location.hash)) {
  handlePageNavigation();
} else {
  showHomepage();
}

setupMap();
console.log("WESH KAYEN: Profile dashboard connected.");
wkSupabase.auth.getSession().then(({ data, error }) => {  const check = document.createElement("div");

  check.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 10px;
    z-index: 999999;
    background: #222;
    color: white;
    padding: 14px;
    border-radius: 10px;
    font-size: 13px;
    max-width: 90%;
    overflow-wrap: anywhere;
  `;

  check.textContent = error
    ? "Session error: " + error.message
    : "Logged-in user: " + (data.session?.user?.id ?? "No active session");

  document.body.appendChild(check);
});
