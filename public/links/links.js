// All the links on the page. Edit this file only.
//
// Add:    copy a { ... }, block, paste it where you want it, and change the text.
// Remove: delete the whole { ... }, block.
// Order:  the page shows links in the same order as this file.
//
// title     the text people see
// subtitle  optional smaller line under the title
// url       where it opens (for a page or PDF in the itinerary folder: "itinerary/tawang.pdf")
// image     optional small picture, just its file name; save it in the images folder
// banner    optional wide picture shown above the title, also in the images folder
const LINKS = {
  home: [
    {
      title: "Instagram",
      url: "https://www.instagram.com/heysujayy",
      image: "instagram.svg",
      banner: "cover.jpg",
    },
    {
      title: "App I use to sort my photos",
      subtitle: "Postcard, a free Mac app I built",
      url: "/#/case/postcard",
      image: "postcard.png",
    },
  ],

  // Grid of posts on Home, three in a row.
  // image  the cover, in the images folder (3:4 looks best)
  // views  optional; Instagram can't update it here, so change it by hand
  reels: [
    {
      title: "This is going to be fun",
      url: "https://www.instagram.com/reel/DfPlU4OPXW1/",
      image: "reel-fun-ride.jpg",
      views: "2.25M",
    },
    {
      title: "How it's done on the Himalayan 450",
      url: "https://www.instagram.com/reel/DQlimG4EqwS/",
      image: "reel-himalayan-450.jpg",
      views: "547K",
    },
    {
      title: "Taking the roads less travelled",
      url: "https://www.instagram.com/p/DYU2lsBErZB/",
      image: "post-less-travelled.jpg",
    },
  ],

  shop: [
    {
      title: "133 cm Tripod with Phone Holder",
      subtitle: "I use this for hands-free shots of me and the bike.",
      url: "https://www.amazon.in/dp/B07N42JB4S?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=190cb881b520a15ba7f0c6120e9af96c&ref_=as_li_ss_tl",
      image: "tripod.jpg",
    },
    {
      title: "Handlebar Phone Holder",
      subtitle: "I use this for following maps while I ride.",
      url: "https://www.amazon.in/dp/B0CY28L7XH?linkCode=sl2&tag=sujayalaspure-21&linkId=cef9666dee71343c19bf927648584c8e&ref_=as_li_ss_tl",
      image: "phone-holder.jpg",
    },
    {
      title: "Adjustable Arm Mount",
      subtitle: "I use this for getting the camera angle right.",
      url: "https://link.amazon/B0a4UTnqz",
      image: "joint-mount.jpg",
    },
    {
      title: "Action Pro 3M Chin Mount",
      subtitle: "I use this for first-person riding videos.",
      url: "https://www.amazon.in/dp/B09RK2L1GD?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=2c5baa5cf60139d7e9eb3f501a2ce327&ref_=as_li_ss_tl",
      image: "chin-mount.jpg",
    },
    {
      title: "J-Hook Buckle Mount",
      subtitle: "I use this for clipping my camera on and off quickly.",
      url: "https://www.amazon.in/dp/B077GHXZ34?th=1&linkCode=sl2&tag=sujayalaspure-21&linkId=6610fbba97a60aa9f5f070f54a0b93df&ref_=as_li_ss_tl",
      image: "j-hook.jpg",
    },
    {
      title: "Action Cam Chin Mount",
      subtitle: "I use this for filming from chin height.",
      url: "https://www.amazon.in/dp/B088TB7SCD?psc=1&linkCode=sl2&tag=sujayalaspure-21&linkId=94ead0c24315c88b1058d7b3e2af9b25&ref_=as_li_ss_tl",
      image: "bluarmor-mount.jpg",
    },
  ],

  // Shows "coming soon" while this is empty.
  itinerary: [
    {
      title: "Long Way East",
      subtitle: "24 days, 5,000+ km, Guwahati to Guwahati",
      url: "itinerary/long-way-east.html",
      image: "long-way-east.jpg",
    },
  ],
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
