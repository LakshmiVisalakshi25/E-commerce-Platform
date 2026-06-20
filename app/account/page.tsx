import Link from "next/link";

export default function AccountPage() {
  return (
    <main className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        My Account
      </h1>

      <div className="space-y-4">

        <div className="border p-4 rounded">
          <h2 className="font-bold">
            Profile
          </h2>

          <p>
            Demo User
          </p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="font-bold">
            Order History
          </h2>

          <p>
            No orders yet.
          </p>
        </div>

        <Link
          href="/account/wishlist"
          className="
          inline-block
          bg-black
          text-white
          px-4
          py-2
          rounded
          "
        >
          View Wishlist
        </Link>

      </div>

    </main>
  );
}