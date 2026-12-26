export const themes = {film:"Ivory Heirloom", silk:"Royal Sannasa", araliya:"Lotus Reverie"} as const
export type Theme = keyof typeof themes
export const sample = {
  theme:"film" as Theme, bride:"Kavindi", groom:"Dineth", brideSi:"කවින්දි", groomSi:"දිනෙත්",
  parents:"With the blessings of our families", parentsSi:"අපගේ දෙමාපියන්ගේ ආශීර්වාදයෙන්",
  wording:"We would love to have you with us as we celebrate our marriage.", wordingSi:"අපගේ විවාහ මංගල්‍යය වෙනුවෙන් ඔබට සෙනෙහසින් ඇරයුම් කරමු.",
  date:"2027-08-14", start:"08:45", ceremony:"09:42", end:"16:30", venue:"Hotel Yapahuwa Paradise",venueSi:"යාපහුව පැරඩයිස් හෝටලය", address:"Kingdom Road, Yapahuwa, Maho",addressSi:"කිංඩම් පාර, යාපහුව, මහව", maps:"https://www.google.com/maps/search/?api=1&query=7.82876,80.311",contact:"",
  portrait:"/images/film-couple-golden.webp", detail:"/images/film-couple-hands.webp", video:"", poster:""
}
export type Wedding = typeof sample
export type Party = {name:string,nameSi:string,seats:number,language:"en"|"si",phone:string}
export type Reply = {attending:number,note:string,version:number}
export function validWedding(data: Wedding) {
  return Object.hasOwn(themes,data.theme) && Object.keys(sample).every(k=>typeof data[k as keyof Wedding]==="string") &&
    [data.bride,data.groom,data.venue,data.brideSi,data.groomSi,data.venueSi,data.wording,data.wordingSi].every(v=>v.trim()) &&
    /^\d{4}-\d{2}-\d{2}$/.test(data.date) && [data.start,data.ceremony,data.end].every(v=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) &&
    data.start<=data.ceremony && data.ceremony<=data.end && /^https:\/\//.test(data.maps)
}
