interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const myProfile: CohortMember = {
  name: "ayan ismail",
  location: "Garissa, Kenya",
  goals: [
    "Become a software engineer",
    "Build useful applications",
    "Improve my coding skills"
  ],
  githubUrl: "https://github.com/diamondhafaz23-design"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(myProfile));
