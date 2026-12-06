/**
 * People shown on the homepage (profile pictures in the app screens,
 * "sipped with" cards, the leaderboard and the row under the hero).
 * Real Sipp’d members who agreed to be featured (owner, Dec 6, 2026).
 * Photos live in public/images (square, 400px, location data removed).
 */
export type HomePerson = { name: string; src: string | null; tint: string };

export const PEOPLE = {
  alex: { name: "Alex", src: "/images/alex-avatar.jpg", tint: "bg-foam" },
  mario: { name: "Mario", src: "/images/people/mario.jpg", tint: "bg-[#E9D6C3]" },
  steph: { name: "Steph", src: "/images/people/steph.jpg", tint: "bg-[#D9E3D6]" },
  jillian: { name: "Jillian", src: "/images/people/jillian.jpg", tint: "bg-[#EADBCB]" },
  mike: { name: "Mike", src: "/images/people/mike.jpg", tint: "bg-[#E9D6C3]" },
  karen: { name: "Karen", src: "/images/people/karen.jpg", tint: "bg-[#D9E3D6]" },
} satisfies Record<string, HomePerson>;

/** Order for the row of faces under the hero (Alex first). */
export const PEOPLE_ROW: HomePerson[] = [PEOPLE.alex, PEOPLE.mario, PEOPLE.steph, PEOPLE.jillian, PEOPLE.mike, PEOPLE.karen];
