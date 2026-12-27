// All the links on the page. Edit this file only.
//
// Add:    copy a { ... }, block, paste it where you want it, and change the text.
// Remove: delete the whole { ... }, block.
// Order:  the page shows links in the same order as this file.
//
// title   the text people see
// url     where it opens (for a PDF saved in this folder, just its name: "tawang.pdf")
// image   optional small picture, just its file name; save it in the images folder
// banner  optional wide picture shown above the title, also in the images folder
const LINKS = {
  home: [
    {
      title: "Instagram",
      url: "https://www.instagram.com/heysujayy",
      image: "instagram.svg",
      banner: "cover.jpg",
    },
  ],

  shop: [
    {
      title: "Aluminum Tripod (133CM) with Phone Holder & Carry Bag",
      url: "https://www.amazon.in/dp/B07N42JB4S?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=190cb881b520a15ba7f0c6120e9af96c&ref_=as_li_ss_tl",
      image: "tripod.jpg",
    },
    {
      title: "Quick Lock Handlebar Motorcycle Mobile Holder",
      url: "https://www.amazon.in/dp/B0CY28L7XH?linkCode=sl2&tag=sujayalaspure-21&linkId=cef9666dee71343c19bf927648584c8e&ref_=as_li_ss_tl",
      image: "phone-holder.jpg",
    },
    {
      title: "Adjust Arm Straight Joints Mount",
      url: "https://link.amazon/B0a4UTnqz",
      image: "joint-mount.jpg",
    },
    {
      title: "Action Pro 3M Helmet Chin Mount",
      url: "https://www.amazon.in/dp/B09RK2L1GD?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=2c5baa5cf60139d7e9eb3f501a2ce327&ref_=as_li_ss_tl",
      image: "chin-mount.jpg",
    },
    {
      title: "Helmet J Hook Quick Release Buckle Mount",
      url: "https://www.amazon.in/dp/B077GHXZ34?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=6610fbba97a60aa9f5f070f54a0b93df&ref_=as_li_ss_tl",
      image: "j-hook.jpg",
    },
    {
      title: "Action-cam Compatible Chin Mount for Motorcycle Helmets",
      url: "https://www.amazon.in/dp/B088TB7SCD?psc=1&linkCode=sl2&tag=sujayalaspure-21&linkId=94ead0c24315c88b1058d7b3e2af9b25&ref_=as_li_ss_tl",
      image: "bluarmor-mount.jpg",
    },
  ],

  // Shows "coming soon" while this is empty.
  itinerary: [],
}

// Links people unlock at /links/get/?id=NAME (paste a post, then follow).
// The part before the colon is the NAME, so "youtube" opens at /links/get/?id=youtube
// Use lowercase letters, numbers and dashes for the name.
//
// title    the text above the button
// url      where it opens
// heading  optional second line of the big heading, like "Get the route."
//          Leave it out to show "Get the link."
// type     optional 3D picture at the top: "route" (map) or "itinerary" (planner)
//          Leave it out to show the helmet.
// banner   optional wide picture shown above the title, from the images folder
const LOCKED_LINKS = {
  "youtube": {
    title: "My YouTube channel",
    url: "https://www.youtube.com/@sujayalaspure",
    heading: "Get the route.",
  },
}
