import type { Metadata } from "next";
import { Suspense } from "react";
import { signOut } from "@/app/actions/auth";
import { ProfileForm } from "@/components/auth/ProfileForm";
import { initials, requireUser } from "@/lib/auth";
import { getProfileStats } from "@/lib/lending";

export const metadata: Metadata = { title: "Profile · BorrowBoard" };

export default function ProfilePage() {
  return (
    <section className="narrow-wide">
      <span className="label">Profile</span>
      <Suspense fallback={<p className="app-sub">Loading your profile…</p>}>
        <Profile />
      </Suspense>
    </section>
  );
}

async function Profile() {
  const user = await requireUser();
  const s = await getProfileStats(user.id);
  const record = s.returned ? `${s.onTime} of ${s.returned} returned on time` : "No returns yet";

  return (
    <>
      <div className="profile-head">
        <span className="avatar avatar-xl">{initials(user.name)}</span>
        <div>
          <h1 className="h2">{user.name}</h1>
          <p className="item-meta">{user.email}</p>
        </div>
      </div>

      <div className="summary">
        <span className="sum">
          <b>{s.listed}</b> listed
        </span>
        <span className="sum">
          <b>{s.lentNow}</b> lent out
        </span>
        <span className="sum">
          <b>{s.borrowedNow}</b> borrowed
        </span>
        <span className={`sum${s.overdueNow ? " late" : ""}`}>
          <b>{s.overdueNow}</b> overdue
        </span>
      </div>

      <div className="panel-box">
        <h2 className="box-title">Borrowing record</h2>
        <p className="box-line">{record}</p>
        <p className="box-note">Counts things you borrowed and gave back by the date you picked.</p>
      </div>

      <div className="panel-box">
        <h2 className="box-title">Your details</h2>
        <ProfileForm name={user.name} />
        <div className="field profile-email">
          <span className="field-label">Email</span>
          <span className="field-static">{user.email}</span>
        </div>
      </div>

      <div className="panel-box">
        <h2 className="box-title">Log out</h2>
        <p className="box-note">To act as someone else, log out and log in with their account.</p>
        <form action={signOut}>
          <button className="btn btn-sm btn-line" type="submit">
            Log out
          </button>
        </form>
      </div>
    </>
  );
}
