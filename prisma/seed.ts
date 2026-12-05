import bcrypt from "bcryptjs";
import { addDays, isoDate, lastCompleteWeekStart } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.weekInsight.deleteMany();
  await prisma.painEntry.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = await Promise.all(PERMISSIONS.map((item) => prisma.permission.create({ data: item })));
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Pain Margin install, including role permissions, account deletion, the insightEnabled flag, and every margin.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Studio desk. Edit margin lines, run PAIN_WEEK, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal margin. Log your own site, score, and note, and read your own week insights.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@painmargin.test",
      passwordHash: adminHash,
      name: "Mara Ellison",
      phone: "01952 000 410",
      address: "12 Kiln Lane, Ironbridge",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@painmargin.test",
      passwordHash: staffHash,
      name: "Jules Okonkwo",
      phone: "01952 000 414",
      address: "4 Foundry Row, Ironbridge",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@painmargin.test",
      passwordHash: userHash,
      name: "Helen Voss",
      phone: "01952 000 418",
      address: "8 Coalport Path, Ironbridge",
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Pain Margin" },
      { key: "supportEmail", value: "hello@painmargin.test" },
      { key: "journalName", value: "Personal margin" },
      { key: "insightEnabled", value: "true" },
    ],
  });

  const monday = lastCompleteWeekStart();
  const memberLines = [
    { offset: 0, site: "lower-back", score: 4, note: "Sat too long at the bench. The ache sat at the belt line." },
    { offset: 1, site: "lower-back", score: 5, note: "Same site after the river walk. Stood up slowly." },
    { offset: 2, site: "lower-back", score: 6, note: "Stiff on standing from the kitchen chair." },
    { offset: 3, site: "neck", score: 3, note: "Turned toward the window for most of the afternoon." },
    { offset: 4, site: "left-knee", score: 7, note: "Stairs at the station. The left knee led the way down." },
    { offset: 5, site: "lower-back", score: 9, note: "Could not find a still position on the sofa. Logged the day and stopped there." },
    { offset: 6, site: "head", score: 2, note: "A dull head in the morning. It had eased by the time the lamps came on." },
  ];

  for (const line of memberLines) {
    await prisma.painEntry.create({
      data: {
        userId: member.id,
        site: line.site,
        score: line.score,
        note: line.note,
        loggedOn: addDays(monday, line.offset),
      },
    });
  }
  await prisma.painEntry.create({
    data: {
      userId: staff.id,
      site: "right-shoulder",
      score: 4,
      note: "Right shoulder after carrying the sample boards up the stair.",
      loggedOn: addDays(monday, 2),
    },
  });

  await prisma.job.create({
    data: {
      type: "PAIN_WEEK",
      payload: JSON.stringify({ userId: member.id, weekStart: isoDate(monday) }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await prisma.job.create({
    data: {
      type: "PAIN_WEEK",
      payload: JSON.stringify({ userId: staff.id, weekStart: isoDate(monday) }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const insight = await prisma.weekInsight.findUnique({
    where: { userId_weekStart: { userId: member.id, weekStart: monday } },
  });
  if (!insight) throw new Error("Seed expected a week insight for the member.");
  if (insight.commonSite !== "lower-back") throw new Error(`Expected lower-back, got ${insight.commonSite}.`);
  if (Math.abs(insight.averageScore - 5.1) > 0.05) throw new Error(`Expected average 5.1, got ${insight.averageScore}.`);
  if (insight.entryCount !== 7 || insight.severeCount !== 1) {
    throw new Error("Seed week counts did not match 7 entries and 1 severe score.");
  }
  if (!insight.detail.includes("Contact your clinician.")) throw new Error("Severe week must say to contact a clinician.");
  if (!insight.detail.includes("does not prescribe pain medicine")) throw new Error("Insight must refuse a prescription.");

  const staffInsight = await prisma.weekInsight.findUnique({
    where: { userId_weekStart: { userId: staff.id, weekStart: monday } },
  });
  if (!staffInsight || staffInsight.commonSite !== "right-shoulder" || Math.abs(staffInsight.averageScore - 4) > 0.05) {
    throw new Error("Staff week insight was not the single right-shoulder line.");
  }
  if (staffInsight.severeCount !== 0) throw new Error("Staff week should not be marked severe.");

  const memberJob = await prisma.job.findFirst({
    where: { type: "PAIN_WEEK", status: "completed", payload: { contains: member.id } },
  });
  if (!memberJob?.result.includes("Average score 5.1") || !memberJob.result.includes("Lower back")) {
    throw new Error("PAIN_WEEK result did not record the average and the most common site.");
  }

  await prisma.blogPost.create({
    data: {
      slug: "a-week-is-an-average-and-a-site",
      title: "A week is an average and a site",
      excerpt: "The Monday job files two facts: the average score, and the site that showed up most often.",
      authorName: "Mara Ellison",
      published: true,
      content: article([
        "Pain Margin does not turn a week into a story about causes. PAIN_WEEK reads the lines whose dates fall from Monday through Sunday and writes one insight.",
        "The average is the scores added together, divided by how many lines there are, then rounded to one decimal place. Seven scores of 4, 5, 6, 3, 7, 9, and 2 become 5.1.",
        "The most common site is the label that appears on the most lines. A tie goes to the label that comes first in the alphabet, so the result does not flicker. Lower back four times, and three other sites once, files lower back.",
        "That pair is the whole insight. It is a diary summary. It is not a diagnosis, and it does not prescribe pain medicine.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "when-the-score-is-nine-or-ten",
      title: "When the score is 9 or 10",
      excerpt: "Those two numbers add one sentence: contact your clinician. The book stops there.",
      authorName: "Mara Ellison",
      published: true,
      content: article([
        "The scale runs from 0 to 10 because that is the range you can say out loud. Quiet, light, mid, and heavy are names for the bands underneath. Severe is reserved for 9 and 10.",
        "On a severe line the page shows “Contact your clinician.” The week insight repeats that sentence when the week contains any 9 or 10. The sentence is a prompt to use the care you already have.",
        "Pain Margin will not name a medicine, a dose, or a treatment. If you need that conversation, it belongs with your clinician, not with this journal.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "why-the-site-list-is-fixed",
      title: "Why the site list is fixed",
      excerpt: "A fixed list is what lets a week name one most common site without guessing at spelling.",
      authorName: "Jules Okonkwo",
      published: true,
      content: article([
        "Left knee and right knee are different sites. The head is one site, and the note can say whether it sat behind the eyes or at the temples. The chest is one site too.",
        "If the list were a blank box, “low back”, “lower-back”, and “lumbar” would split one place into three and the most common site would lie. The fixed list keeps the tally honest.",
        "The list is a set of labels for a journal. It is not a map of causes, and choosing chest or head does not start a workup inside the software.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Sen",
        role: "Studio potter, Coalport",
        quote: "I can see the lower back showing up four days in a row without the page turning into a treatment plan.",
        sortOrder: 1,
      },
      {
        name: "Tom Adler",
        role: "Archivist",
        quote: "The Monday job files one number and one site. That is the whole insight, and I can hand the week to my clinician as a list.",
        sortOrder: 2,
      },
      {
        name: "Ruth Hale",
        role: "Gardener",
        quote: "When I typed a 9, the book told me to contact my clinician and stopped there.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Field notes",
        price: "£0",
        period: "forever",
        description: "One person, one margin, and the Monday insight on your own lines.",
        features: "Site, score, and note\nWeek average and most common site\nCSV of your own lines\nScores of 9 or 10 say contact your clinician",
        sortOrder: 1,
      },
      {
        name: "Kiln desk",
        price: "£9",
        period: "month",
        description: "A household book with a staff seat that can review lines and run PAIN_WEEK.",
        features: "Everything in Field notes\nStaff review of every margin\nShared CSV\nStaff still cannot edit roles or delete accounts",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Foundry install",
        price: "£28",
        period: "month",
        description: "A private install for a team that already has its own clinicians. The software still does not prescribe.",
        features: "Private SQLite file on your machine\nAudit log and role matrix\ninsightEnabled flag\nNo medicine names anywhere in the product",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Margin mark",
        path: "/brand/mark.svg",
        mime: "image/svg+xml",
        note: "Warm gray field with a rust margin rule. Used on the public mark.",
      },
      {
        name: "Score chip",
        path: "/brand/mark.svg",
        mime: "image/svg+xml",
        note: "The same mark stands in for the score chip until a second drawing is filed.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Idris Cole",
      email: "idris@example.com",
      subject: "What a week insight contains",
      message: "I want to confirm the Monday summary is only an average score and the most common site, and that a 9 does not come with any medicine advice.",
      userId: null,
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.finish",
      entity: "Setting",
      detail: `Seeded the week of ${isoDate(monday)} for Helen Voss and Jules Okonkwo. insightEnabled is true.`,
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
