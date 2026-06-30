export const manifest = {
  screens: {
    scr_w148gc: { name: "Home", route: "/", position: { "x": 160, "y": 220 } },
    scr_3igqhs: { name: "About", route: "/about", position: { "x": 1560, "y": 220 } },
    scr_h2m6q8: { name: "Services", route: "/services", position: { "x": 2960, "y": 220 } },
    scr_1j3jd7: { name: "Projects", route: "/projects", position: { "x": 4360, "y": 220 } },
    scr_2zt522: { name: "Contact", route: "/contact", position: { "x": 5760, "y": 220 } }
  },
  sections: {
    sec_4vjnsy: { name: "Main website navigation", x: 0, y: 0, width: 7120, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_4vjnsy", children: [
    { kind: "screen", id: "scr_w148gc" },
    { kind: "screen", id: "scr_3igqhs" },
    { kind: "screen", id: "scr_h2m6q8" },
    { kind: "screen", id: "scr_1j3jd7" },
    { kind: "screen", id: "scr_2zt522" }]
  }]

};