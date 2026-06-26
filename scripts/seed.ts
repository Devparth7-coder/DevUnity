import "dotenv/config";
import crypto from "node:crypto";
import { hashPassword } from "@devunity/auth";
import { connectDatabase, PermissionModel, RoleModel, UserModel } from "@devunity/database";
import { permissionKeys, rolePermissionMatrix } from "@devunity/types";
import { parseRuntimeEnv } from "@devunity/config";

const leadership = [
  { name: "Dev Parth", username: "dev_parth", email: "dev.parth@devunity.local", roles: ["president"] },
  { name: "Hariom Yadav", username: "hariom_yadav", email: "hariom.yadav@devunity.local", roles: ["vice_president"] },
  {
    name: "Devansh Kumar Yadav",
    username: "devansh_yadav",
    email: "devansh.yadav@devunity.local",
    roles: ["tech_head"],
  },
  { name: "Avanish Kumar", username: "avanish_kumar", email: "avanish.kumar@devunity.local", roles: ["member"] },
] as const;

async function main() {
  const env = parseRuntimeEnv(process.env);
  await connectDatabase({ uri: env.MONGODB_URI, appName: "devunity-seed" });

  await Promise.all(
    permissionKeys.map((key) =>
      PermissionModel.updateOne(
        { key },
        {
          $set: {
            key,
            label: key
              .split(":")
              .map((part) => part[0]!.toUpperCase() + part.slice(1))
              .join(" "),
            group: key.split(":")[0],
            description: `Allows ${key.replace(":", " ")} operations.`,
          },
        },
        { upsert: true },
      ),
    ),
  );

  await Promise.all(
    Object.entries(rolePermissionMatrix).map(([key, permissions]) =>
      RoleModel.updateOne(
        { key },
        {
          $set: {
            key,
            label: key
              .split("_")
              .map((part) => part[0]!.toUpperCase() + part.slice(1))
              .join(" "),
            permissions,
            system: true,
          },
        },
        { upsert: true },
      ),
    ),
  );

  const seededPasswordHash = await hashPassword(crypto.randomBytes(32).toString("hex"));

  await Promise.all(
    leadership.map((person) =>
      UserModel.updateOne(
        { email: person.email },
        {
          $setOnInsert: {
            name: person.name,
            username: person.username,
            email: person.email,
            passwordHash: seededPasswordHash,
            emailVerifiedAt: new Date(),
            contributionScore: 0,
            badges: [],
          },
          $set: {
            roles: person.roles,
          },
        },
        { upsert: true },
      ),
    ),
  );

  await process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
