
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ayan Ismail",
  location: "Garissa, Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build useful web applications",
    "Improve my programming skills"
  ],
  githubUrl: "https://github.com/diamondhafaz23-design"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
