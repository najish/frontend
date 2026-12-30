import { useSelector } from "react-redux";
import "./AccountPage.css";

const AccountPage = ({ page }) => {
    const customer = useSelector((state) => state.auth.customer);

    if (page === "settings") {
        return (
            <section className="account-page">
                <h1>Settings</h1>
                <p>Account settings will be available here.</p>
            </section>
        );
    }

    return (
        <section className="account-page">
            <h1>Your profile</h1>
            <dl>
                <div><dt>Name</dt><dd>{customer?.fullName || "Not provided"}</dd></div>
                <div><dt>Email</dt><dd>{customer?.email || "Not provided"}</dd></div>
                {customer?.phone && <div><dt>Phone</dt><dd>{customer.phone}</dd></div>}
            </dl>
        </section>
    );
};

export default AccountPage;
