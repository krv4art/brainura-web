import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";

export const metadata: Metadata = {
  alternates: { canonical: "/delete-account" },
  title: "Delete Your Brainura Account",
  description:
    "How to delete your Brainura account and the data linked to it, in the app or by request.",
};

// Страница для Google Play (Data Safety → ссылка на удаление аккаунта) и для тех,
// у кого приложения уже нет. Что удаляется и что остаётся — в /privacy §8.1.
export default function DeleteAccountPage() {
  return (
    <LegalShell title="Delete Your Account" updated="November 27, 2026">
      <p>
        Brainura (developer: Hanna Kravchenko) does not ask for your email or
        name. The app creates an anonymous account on your device so it can save
        your results, Arena games and votes. You can delete that account and
        the data linked to it at any time.
      </p>

      <h2>In the app (fastest)</h2>
      <ol className="mt-4 list-decimal pl-6 text-[var(--color-text-secondary)]">
        <li>Open Brainura and go to <strong>Settings</strong>.</li>
        <li>Scroll down to <strong>Danger Zone</strong>.</li>
        <li>
          Tap <strong>Delete Account</strong> and confirm.
        </li>
      </ol>
      <p>
        Deletion happens right away. Your account, game results, nickname,
        avatar, Arena data, votes and support conversations are removed from
        our servers, and progress on the device is erased. Details are in our{" "}
        <a href="/privacy">Privacy Policy, section 8.1</a>.
      </p>

      <h2>Without the app</h2>
      <p>
        If you have already removed the app, email{" "}
        <a href="mailto:krv4art.dev@gmail.com?subject=Account%20deletion%20request">
          krv4art.dev@gmail.com
        </a>{" "}
        with the subject &quot;Account deletion request&quot;. Because the
        account is anonymous, include anything that lets us find it, for
        example your Arena nickname or player code. We delete the data within
        30 days and reply to confirm.
      </p>

      <h2>What is kept</h2>
      <ul>
        <li>
          Arena duels you played against other people: the opponent keeps their
          result, your side is detached from you and shown as an anonymous
          &quot;Player&quot;.
        </li>
        <li>
          Exercise ideas that other people voted for stay for the community,
          without any link to you.
        </li>
        <li>
          Pseudonymous analytics and crash data, and purchase records kept by
          Apple or Google, for the periods described in the Privacy Policy.
        </li>
      </ul>
      <p>
        Deleting your account does not cancel a subscription. Manage
        subscriptions in your App Store or Google Play settings.
      </p>
    </LegalShell>
  );
}
