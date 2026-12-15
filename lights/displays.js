/* Glow Chasers / Sunset to Sparkle data file.
   One record per display or event. Edit this file to add, change or remove a stop.
   Rules: public, promoted places only, or a home whose owner signed up and was approved.
   Never add a private home that someone else reported.
   mode: "drive" = Glow Chasers (look from the car or a short walk)
         "event" = Sunset to Sparkle (festival or event with a set time)
         "both"  = shows in both modes
   lat/lng: approximate pin placed from the street grid; directions always use the address.
   checked: the date the dates and hours were last checked at the source. */
window.GLOW_DATA = {
  updated: "2026-12-15",
  items: [
    {id:"gil-water-tower", name:"Water Tower Plaza holiday lighting", city:"Gilbert", area:"Heritage District",
     address:"45 W Page Ave, Gilbert, AZ 85233", lat:33.3528, lng:-111.7897, mode:"both",
     occasion:"Christmas", kind:"Town display", start:"2026-11-30", end:"2026-12-31",
     hours:"Lighting night Nov 30, 6 to 8:30 PM. Tower stays lit through the season (end date not posted).",
     cost:"Free", source:"https://www.arizonapulse.com/gilbert/events/east-valley-christmas-events-2026-gilbert-chandler-mesa-queen-creek", checked:"2026-12-15", note:"End date unverified"},
    {id:"gil-riparian", name:"Riparian After Dark", city:"Gilbert", area:"Riparian Preserve at Water Ranch",
     address:"2757 E Guadalupe Rd, Gilbert, AZ 85234", lat:33.3622, lng:-111.7338, mode:"event",
     occasion:"Winter season", kind:"Lighted walk", start:"2026-12-11", end:"2026-12-22",
     hours:"Evenings. Last year ran 5:30 to 9 PM; 2026 hours not yet confirmed.",
     cost:"Ticketed (price not confirmed)", source:"https://www.gilbertaz.gov/departments/parks-and-recreation/special-events-and-permits/riparian-after-dark", checked:"2026-12-15", note:"Buy a time slot before you go"},
    {id:"gil-az-christmas-lights", name:"Arizona Christmas Lights", city:"Gilbert", area:"Valor Christian Center",
     address:"3015 E Warner Rd, Gilbert, AZ 85296", lat:33.3340, lng:-111.7196, mode:"event",
     occasion:"Christmas", kind:"Light show", start:"2026-12-04", end:"2026-12-27", closed:["2026-12-07","2026-12-08","2026-12-14","2026-12-15","2026-12-25"],
     hours:"6 to 9:30 PM Sun to Thu, 6 to 10 PM Fri and Sat. Closed Dec 7, 8, 14, 15 and 25.",
     cost:"$12.95 adult, $9.95 child, plus tax. Drone show nights Dec 18 to 23: $17.95 adult.", source:"https://arizonachristmaslights.com/", checked:"2026-12-15"},
    {id:"gil-agritopia", name:"Agritopia neighborhood lights", city:"Gilbert", area:"Agritopia",
     address:"3000 E Ray Rd, Gilbert, AZ 85296", lat:33.3205, lng:-111.7215, mode:"drive",
     occasion:"Christmas", kind:"Neighborhood", start:"2026-12-01", end:"2026-12-31",
     hours:"Evenings. Dates not posted; most homes light up through December.",
     cost:"Free", source:"https://www.arizonapulse.com/gilbert/events/east-valley-christmas-events-2026-gilbert-chandler-mesa-queen-creek", checked:"2026-12-15", note:"Drive slowly and stay on public streets"},
    {id:"gil-july4", name:"Gilbert July 4th Celebration", city:"Gilbert", area:"Gilbert Regional Park",
     address:"3005 E Queen Creek Rd, Gilbert, AZ 85298", lat:33.2622, lng:-111.7185, mode:"event",
     occasion:"Independence Day", kind:"Festival and fireworks", start:"2026-07-04", end:"2026-07-04", returns:"July 4, 2027 (dates to be posted)",
     hours:"2026: 5 to 9:30 PM", cost:"Free entry; parking $15 per car (card only)",
     source:"https://www.gilbertaz.gov/departments/parks-and-recreation/special-events-and-permits/gilbert-s-july-4th-celebration", checked:"2026-12-15"},
    {id:"mesa-temple-lights", name:"Mesa Temple Christmas Lights", city:"Mesa", area:"Mesa Arizona Temple grounds",
     address:"101 S LeSueur, Mesa, AZ 85204", lat:33.4146, lng:-111.8176, mode:"both",
     occasion:"Christmas", kind:"Church grounds display", start:"2026-11-27", end:"2026-12-30",
     hours:"Nightly 5 to 10 PM", cost:"Free, free parking",
     source:"https://www.yourvalley.net/mesa-independent/stories/mesa-temple-christmas-lights-free-holiday-display-slated-through-dec-30,746703", checked:"2026-12-15"},
    {id:"mesa-nativity", name:"International Nativity Exhibit", city:"Mesa", area:"Mesa Temple Visitors' Center",
     address:"455 E Main St, Mesa, AZ 85203", lat:33.4152, lng:-111.8186, mode:"event",
     occasion:"Christmas", kind:"Indoor exhibit", start:"2026-11-27", end:"2026-12-30",
     hours:"Nightly 5 to 10 PM, plus 11 AM to 1 PM Tue and Thu", cost:"Free",
     source:"https://www.yourvalley.net/mesa-independent/stories/mesa-temple-christmas-lights-free-holiday-display-slated-through-dec-30,746703", checked:"2026-12-15"},
    {id:"mesa-merry-main", name:"Merry Main Street", city:"Mesa", area:"Downtown Mesa",
     address:"1 N Macdonald, Mesa, AZ 85201", lat:33.4156, lng:-111.8350, mode:"both",
     occasion:"Christmas", kind:"Downtown lights and market", start:"2026-11-27", end:"2026-12-31",
     hours:"Kick-off Nov 27, 5 to 10 PM. Runs about a month; daily times at the source.", cost:"Free",
     source:"https://www.mesaaz.gov/Activities-Culture/City-Calendar/Merry-Main-Street-Kick-off", checked:"2026-12-15", note:"End date unverified"},
    {id:"mesa-dia-muertos", name:"Día de los Muertos Festival", city:"Mesa", area:"Mesa Arts Center",
     address:"1 E Main St, Mesa, AZ 85201", lat:33.4153, lng:-111.8318, mode:"event",
     occasion:"Día de los Muertos", kind:"Festival", start:"2026-10-24", end:"2026-10-25", returns:"October 2027 (dates to be posted)",
     hours:"2026: Sat noon to 10 PM, Sun noon to 5 PM, relaxed hour 11 AM to noon both days", cost:"Free",
     source:"https://www.mesaaz.gov/Activities-Culture/City-Calendar/Día-de-los-Muertos-Festival", checked:"2026-12-15"},
    {id:"mesa-easter-pageant", name:"Mesa Easter Pageant", city:"Mesa", area:"Mesa Arizona Temple grounds",
     address:"101 S LeSueur, Mesa, AZ 85204", lat:33.4140, lng:-111.8170, mode:"event",
     occasion:"Easter", kind:"Outdoor pageant", start:"2026-03-25", end:"2026-04-04", returns:"Spring 2027 (dates to be posted)",
     hours:"Evenings; times at the source", cost:"Free",
     source:"https://mesatemple.org/?p=11189", checked:"2026-12-15", note:"2026 dates; 2027 not posted"},
    {id:"chd-tumbleweed", name:"Tumbleweed Tree", city:"Chandler", area:"Dr. A.J. Chandler Park",
     address:"3 S Arizona Ave, Chandler, AZ 85225", lat:33.3031, lng:-111.8414, mode:"both",
     occasion:"Christmas", kind:"City display", start:"2026-12-05", end:"2026-12-31",
     hours:"Tree lighting and Parade of Lights Dec 5 (parade 6:45 PM, lights about 8 PM). Tree stays up through the season (end date not posted).",
     cost:"Free", source:"https://www.arizonapulse.com/gilbert/events/east-valley-christmas-events-2026-gilbert-chandler-mesa-queen-creek", checked:"2026-12-15", note:"End date unverified"},
    {id:"chd-diwali", name:"Diwali: Festival of Lights", city:"Chandler", area:"Chandler City Hall Courtyard",
     address:"175 S Arizona Ave, Chandler, AZ 85225", lat:33.3010, lng:-111.8420, mode:"event",
     occasion:"Diwali", kind:"Festival", start:"2026-11-07", end:"2026-11-07", returns:"Fall 2027 (dates to be posted)",
     hours:"2026: 10 AM to 2 PM", cost:"Free",
     source:"https://www.chandleraz.gov/events/diwali-festival-lights", checked:"2026-12-15"},
    {id:"qc-tree", name:"Queen Creek Hometown Christmas tree", city:"Queen Creek", area:"Queen Creek Town Center",
     address:"21802 S Ellsworth Rd, Queen Creek, AZ 85142", lat:33.2480, lng:-111.6340, mode:"both",
     occasion:"Christmas", kind:"Town display", start:"2026-12-04", end:"2026-12-31",
     hours:"Tree lighting Dec 4, 6 to 8 PM. Tree stays up through the season (end date not posted).", cost:"Free",
     source:"https://www.arizonapulse.com/gilbert/events/east-valley-christmas-events-2026-gilbert-chandler-mesa-queen-creek", checked:"2026-12-15", note:"End date unverified"},
    {id:"qc-schnepf", name:"Christmas at Schnepf Farms", city:"Queen Creek", area:"Schnepf Farms",
     address:"24810 S Rittenhouse Rd, Queen Creek, AZ 85142", lat:33.2160, lng:-111.6110, mode:"event",
     occasion:"Christmas", kind:"Farm lights and activities", start:"2026-11-27", end:"2026-12-27",
     hours:"Evenings; times at the source", cost:"About $19.95 to $27.95 per person (not confirmed at the farm)",
     source:"https://www.arizonapulse.com/gilbert/events/east-valley-christmas-events-2026-gilbert-chandler-mesa-queen-creek", checked:"2026-12-15", note:"Address and price to confirm with the farm"}
  ],
  /* Listed as tips only, no pin, until checked. */
  tips: [
    {name:"Hanukkah public menorah lightings", occasion:"Hanukkah", when:"Hanukkah 2026 runs about Dec 4 to 12", text:"Public lightings across the East Valley are posted by local Jewish community groups. Check the date and place before you go.", source:"https://www.chabad.org/holidays/chanukah/public_lights.asp"},
    {name:"Town of Gilbert Holiday Lights Map", occasion:"Christmas", when:"Each December", text:"The Town runs its own map of homes that residents submitted. Use it for houses until owners can sign up here.", source:"https://www.gilbertaz.gov/community/residents/gilbert-holiday-lights"}
  ]
};
