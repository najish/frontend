
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Profile.css';

import {
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiShoppingBag,
    FiHeart,
    FiSettings,
    FiLogOut,
    FiEdit2,
    FiCalendar,
    FiPlus,
    FiTrash2,
    FiX,
    FiCheck
} from 'react-icons/fi';

const API_BASE_URL = 'http://localhost:5001/api';

const Profile = () => {

    // ==========================================
    // CUSTOMER STATE
    // ==========================================

    const [customer, setCustomer] = useState(null);

    // ==========================================
    // ADDRESS STATE
    // ==========================================

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // ==========================================
    // ADDRESS FORM STATE
    // ==========================================

    const [showAddressForm, setShowAddressForm] = useState(false);

    const [newAddress, setNewAddress] = useState({
        address_type: 'home',
        full_name: '',
        phone: '',
        address_line1: '',
        address_line2: '',
        landmark: '',
        city: '',
        state: '',
        country: '',
        postal_code: ''
    });

    // ==========================================
    // FETCH CUSTOMER ADDRESSES
    // ==========================================

    const fetchCustomerAddresses = async () => {

        try {

            setLoading(true);
            setError(null);

            // Get customer from localStorage
            const storedCustomer = localStorage.getItem('customer');

            if (!storedCustomer) {
                throw new Error('Please login to access your profile.');
            }

            let loggedInCustomer;

            try {
                loggedInCustomer = JSON.parse(storedCustomer);
            } catch {
                throw new Error('Invalid customer session. Please login again.');
            }

            if (!loggedInCustomer?.id) {
                throw new Error('Customer information not found.');
            }

            setCustomer(loggedInCustomer);

            // Get JWT token
            const token = localStorage.getItem('accessToken');

            if (!token) {
                throw new Error('Authentication token not found. Please login again.');
            }

            // Fetch addresses
            const response = await fetch(
                `${API_BASE_URL}/customers/${loggedInCustomer.id}/addresses`,
                {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.status === 401) {
                throw new Error('Your session has expired. Please login again.');
            }

            if (!response.ok) {
                throw new Error(
                    result.message || 'Unable to fetch customer addresses.'
                );
            }

            setAddresses(Array.isArray(result.data) ? result.data : []);

        } catch (error) {

            console.error('Fetch customer addresses:', error);
            setError(error.message);

        } finally {

            setLoading(false);

        }
    };

    // ==========================================
    // INITIAL DATA FETCH
    // ==========================================

    useEffect(() => {

        fetchCustomerAddresses();

    }, []);

    // ==========================================
    // ADDRESS FORM HANDLING
    // ==========================================

    const handleAddressChange = (e) => {

            const { name, value } = e.target;

            setNewAddress(prev => ({
                ...prev,
                [name]: value
            }));

        };

        // ==========================================
        // ADD ADDRESS
        // ==========================================

        // Frontend preview only.
        // Connect this handler to your POST API
        // before using it to save addresses.


    const handleAddAddress = async (e) => {
        e.preventDefault();

        try {
            setError(null);

            const token = localStorage.getItem('accessToken');

            if (!token) {
                throw new Error('Authentication token not found. Please login again.');
            }

            const payload = {
                ...newAddress,
                is_default: addresses.length === 0
            };

            // Step 1: Create address in database
            const response = await axios.post(
                `${API_BASE_URL}/customers/addresses`,
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.status === 201 || response.status === 200) {

                // Step 2: Fetch updated addresses from database
                await fetchCustomerAddresses();

                // Step 3: Reset form
                setNewAddress({
                    address_type: 'home',
                    full_name: '',
                    phone: '',
                    address_line1: '',
                    address_line2: '',
                    landmark: '',
                    city: '',
                    state: '',
                    country: 'India',
                    postal_code: ''
                });

                // Step 4: Close form
                setShowAddressForm(false);
            }

        } catch (error) {
            console.error(
                'Failed to add address:',
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                error.message ||
                'Unable to save address.'
            );
        }
    };


    // ==========================================
    // DELETE ADDRESS
    // ==========================================

    // Frontend-only until DELETE API is connected.

    const handleDeleteAddress = (id) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this address?'
        );

        if (!confirmed) return;

        setAddresses(prev => {

            const updated = prev.filter(
                address => address.id !== id
            );

            // Assign default if the deleted address
            // was the only default address.

            if (
                updated.length > 0 &&
                !updated.some(address => address.is_default)
            ) {
                updated[0] = {
                    ...updated[0],
                    is_default: true
                };
            }

            return updated;

        });

    };

    // ==========================================
    // SET DEFAULT ADDRESS
    // ==========================================

    // Frontend-only until the backend API is connected.

    const handleSetDefault = (id) => {

        setAddresses(prev =>
            prev.map(address => ({
                ...address,
                is_default: address.id === id
            }))
        );

    };

    // ==========================================
    // CUSTOMER DISPLAY DATA
    // ==========================================

    const customerName = customer?.fullName || 'Customer';

    const customerEmail = customer?.email || '';

    const customerPhone = customer?.phone || 'Not provided';

    const joinedDate = customer?.createdAt
        ? new Date(customer.createdAt).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric'
        })
        : 'N/A';

    // ==========================================
    // RENDER
    // ==========================================

    return (

        <div className="profile-page">

            <div className="profile-container">

                {/* Header */}
                <div className="profile-header">

                    <div>
                        <h1>My Profile</h1>

                        <p>
                            Manage your personal information and account settings.
                        </p>
                    </div>

                    <button className="profile-edit-btn">
                        <FiEdit2 />
                        Edit Profile
                    </button>

                </div>

                {/* User Overview */}
                <div className="profile-overview">

                    <div className="profile-avatar">
                        <FiUser />
                    </div>

                    <div className="profile-user-details">

                        <h2>{customerName}</h2>

                        <p>{customerEmail}</p>

                        <span className="profile-member">
                            <FiCalendar />
                            Member since {joinedDate}
                        </span>

                    </div>

                </div>

                {/* Personal Information */}
                <section className="profile-card profile-personal-card">

                    <div className="profile-card-header">
                        <h3>Personal Information</h3>
                        <FiUser />
                    </div>

                    <div className="profile-info-grid">

                        <div className="profile-info-item">
                            <label>Full Name</label>
                            <p>{customerName}</p>
                        </div>

                        <div className="profile-info-item">
                            <label>Email Address</label>

                            <p>
                                <FiMail />
                                {customerEmail}
                            </p>
                        </div>

                        <div className="profile-info-item">
                            <label>Phone Number</label>

                            <p>
                                <FiPhone />
                                {customerPhone}
                            </p>
                        </div>

                    </div>

                </section>

                {/* ================================== */}
                {/* SAVED ADDRESSES */}
                {/* ================================== */}

                <section className="profile-card profile-address-section">

                    <div className="profile-address-heading">

                        <div>
                            <h3>Saved Addresses</h3>
                            <p>Manage your delivery addresses.</p>
                        </div>

                        <button
                            type="button"
                            className="profile-add-address-btn"
                            onClick={() => setShowAddressForm(!showAddressForm)}
                        >

                            {showAddressForm ? <FiX /> : <FiPlus />}

                            {showAddressForm ? 'Cancel' : 'Add Address'}

                        </button>

                    </div>

                    {/* Add Address Form */}
                    {showAddressForm && (

                        <form
                            className="profile-address-form"
                            onSubmit={handleAddAddress}
                        >

                            <h4>Add New Address</h4>

                            <div className="address-form-grid">

                                {/* Address Type */}
                                <div className="address-form-group">

                                    <label>Address Type</label>

                                    <select
                                        name="address_type"
                                        value={newAddress.address_type}
                                        onChange={handleAddressChange}
                                    >
                                        <option value="home">Home</option>
                                        <option value="work">Work</option>
                                        <option value="both">Both</option>
                                    </select>

                                </div>

                                {/* Full Name */}
                                <div className="address-form-group">

                                    <label>Full Name</label>

                                    <input
                                        type="text"
                                        name="full_name"
                                        value={newAddress.full_name}
                                        onChange={handleAddressChange}
                                        placeholder="Enter full name"
                                        required
                                    />

                                </div>

                                {/* Phone */}
                                <div className="address-form-group">

                                    <label>Phone Number</label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={newAddress.phone}
                                        onChange={handleAddressChange}
                                        placeholder="10 digit mobile number"
                                        pattern="[0-9]{10}"
                                        required
                                    />

                                </div>

                                {/* Address Line 1 */}
                                <div className="address-form-group full-width">

                                    <label>Address Line 1</label>

                                    <input
                                        type="text"
                                        name="address_line1"
                                        value={newAddress.address_line1}
                                        onChange={handleAddressChange}
                                        placeholder="House number, street, area"
                                        required
                                    />

                                </div>

                                {/* Address Line 2 */}
                                <div className="address-form-group full-width">

                                    <label>Address Line 2 (Optional)</label>

                                    <input
                                        type="text"
                                        name="address_line2"
                                        value={newAddress.address_line2}
                                        onChange={handleAddressChange}
                                        placeholder="Flat, building, apartment"
                                    />

                                </div>

                                {/* Landmark */}
                                <div className="address-form-group">

                                    <label>Landmark (Optional)</label>

                                    <input
                                        type="text"
                                        name="landmark"
                                        value={newAddress.landmark}
                                        onChange={handleAddressChange}
                                        placeholder="Nearby landmark"
                                    />

                                </div>

                                {/* City */}
                                <div className="address-form-group">

                                    <label>City</label>

                                    <input
                                        type="text"
                                        name="city"
                                        value={newAddress.city}
                                        onChange={handleAddressChange}
                                        placeholder="Enter city"
                                        required
                                    />

                                </div>

                                {/* State */}
                                <div className="address-form-group">

                                    <label>State</label>

                                    <input
                                        type="text"
                                        name="state"
                                        value={newAddress.state}
                                        onChange={handleAddressChange}
                                        placeholder="Enter state"
                                        required
                                    />

                                </div>

                                <div className="address-form-group">

                                    <label>Country</label>

                                    <input
                                        type="text"
                                        name="country"
                                        value={newAddress.country}
                                        onChange={handleAddressChange}
                                        placeholder="Enter state"
                                        required
                                    />

                                </div>

                                {/* Postal Code */}
                                <div className="address-form-group">

                                    <label>PIN Code</label>

                                    <input
                                        type="text"
                                        name="postal_code"
                                        value={newAddress.postal_code}
                                        onChange={handleAddressChange}
                                        placeholder="Enter PIN code"
                                        pattern="[0-9]{6}"
                                        required
                                    />

                                </div>

                            </div>

                            <button
                                type="submit"
                                className="profile-save-address-btn"
                            >
                                <FiCheck />
                                Save Address
                            </button>

                        </form>

                    )}

                    {/* ================================== */}
                    {/* ADDRESS LIST */}
                    {/* ================================== */}

                    <div className="profile-address-list">

                        {loading ? (

                            <div className="profile-no-address">
                                <p>Loading your addresses...</p>
                            </div>

                        ) : error ? (

                            <div className="profile-no-address">

                                <p>{error}</p>

                                <button
                                    type="button"
                                    onClick={fetchCustomerAddresses}
                                    className="profile-default-btn"
                                >
                                    Try Again
                                </button>

                            </div>

                        ) : addresses.length === 0 ? (

                            <div className="profile-no-address">

                                <FiMapPin />

                                <p>
                                    You haven't saved any addresses yet.
                                </p>

                            </div>

                        ) : (

                            addresses.map(address => (

                                <div
                                    className="profile-address-card"
                                    key={address.id}
                                >

                                    {/* Address Header */}
                                    <div className="profile-address-card-top">

                                        <div className="profile-address-type">

                                            <FiMapPin />

                                            <strong>
                                                {address.address_type
                                                    ? address.address_type.charAt(0).toUpperCase() +
                                                      address.address_type.slice(1)
                                                    : 'Address'}
                                            </strong>

                                            {address.is_default && (

                                                <span className="default-address-badge">
                                                    Default
                                                </span>

                                            )}

                                        </div>

                                        <button
                                            type="button"
                                            className="profile-delete-address-btn"
                                            onClick={() => handleDeleteAddress(address.id)}
                                            title="Delete address"
                                            aria-label="Delete address"
                                        >
                                            <FiTrash2 />
                                        </button>

                                    </div>

                                    {/* Recipient Name */}
                                    <h4>{address.full_name}</h4>

                                    {/* Address Line 1 */}
                                    <p>{address.address_line1}</p>

                                    {/* Address Line 2 */}
                                    {address.address_line2 && (
                                        <p>{address.address_line2}</p>
                                    )}

                                    {/* Landmark */}
                                    {address.landmark && (
                                        <p>
                                            Near {address.landmark}
                                        </p>
                                    )}

                                    {/* City, State, PIN */}
                                    <p>
                                        {address.city}, {address.state}
                                        {' - '}
                                        {address.postal_code}
                                    </p>

                                    {/* Phone */}
                                    <p className="profile-address-phone">

                                        <FiPhone />

                                        {address.phone}

                                    </p>

                                    {/* Set Default */}
                                    {!address.is_default && (

                                        <button
                                            type="button"
                                            className="profile-default-btn"
                                            onClick={() => handleSetDefault(address.id)}
                                        >
                                            Set as Default
                                        </button>

                                    )}

                                </div>

                            ))

                        )}

                    </div>

                </section>

                {/* ================================== */}
                {/* ACCOUNT LINKS */}
                {/* ================================== */}

                <section className="profile-card profile-quick-links">

                    <h3>My Account</h3>

                    <div className="profile-links">

                        <button className="profile-link">
                            <FiShoppingBag />

                            <span>My Orders</span>

                            <span className="link-arrow">→</span>
                        </button>

                        <button className="profile-link">
                            <FiHeart />

                            <span>My Wishlist</span>

                            <span className="link-arrow">→</span>
                        </button>

                        <button className="profile-link">
                            <FiSettings />

                            <span>Account Settings</span>

                            <span className="link-arrow">→</span>
                        </button>

                    </div>

                    <button className="profile-logout-btn">
                        <FiLogOut />
                        Logout
                    </button>

                </section>

            </div>

        </div>

    );

};

export default Profile;
