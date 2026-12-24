
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiRequest from "../services/api";
import BookingSection from "../components/BookingSection";
import "./Dashboard.css";

const API_BASE_URL = "http://localhost:8080";

const emptyForm = {
  name: "",
  address: "",
  location: "",
  rent: "",
  roomType: "",
  facilities: "",
  description: "",
};

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // PG listing states
  const [pgList, setPgList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  // Loading and messages
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Image management states
  const [pgImages, setPgImages] = useState({});
  const [selectedImages, setSelectedImages] = useState({});
  const [uploadingId, setUploadingId] = useState(null);
  const [deletingImageId, setDeletingImageId] = useState(null);


  // Favorites states
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);
  const [favoritesError, setFavoritesError] = useState("");
  const [favoritesMessage, setFavoritesMessage] = useState("");
  const [removingFavoriteId, setRemovingFavoriteId] = useState(null);


  // Load owner's PG listings and their images
  async function loadOwnerPGs() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/api/owner/pgs");
      setPgList(data);

      const imageResults = await Promise.all(
        data.map(async (pg) => {
          const images = await apiRequest(
            `/api/owner/pgs/${pg.id}/images`
          );

          return [pg.id, images];
        })
      );

      setPgImages(Object.fromEntries(imageResults));
    } catch (err) {
      setError(err.message || "Unable to load PG listings or images.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (
      user?.role === "OWNER" &&
      user?.ownerStatus === "APPROVED"
    ) {
      loadOwnerPGs();
    }
  }, []);


  useEffect(() => {
    if (user?.role === "USER") {
      loadFavorites();
    }
  }, []);


  // Form handling
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  // Add or update PG
  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    const payload = {
      ...form,
      rent: Number(form.rent),
    };

    setSaving(true);

    try {
      if (editingId !== null) {
        await apiRequest(`/api/owner/pgs/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });

        setMessage("PG listing updated successfully.");
      } else {
        await apiRequest("/api/owner/pgs", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        setMessage(
          "PG listing added successfully. You can upload images below."
        );
      }

      resetForm();
      await loadOwnerPGs();
    } catch (err) {
      setError(err.message || "Unable to save PG listing.");
    } finally {
      setSaving(false);
    }
  }

  // Edit PG
  function handleEdit(pg) {
    setEditingId(pg.id);

    setForm({
      name: pg.name || "",
      address: pg.address || "",
      location: pg.location || "",
      rent: pg.rent?.toString() || "",
      roomType: pg.roomType || "",
      facilities: pg.facilities || "",
      description: pg.description || "",
    });

    setError("");
    setMessage("");

    document.getElementById("pg-management-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  // Delete PG
  async function handleDelete(pgId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this PG listing?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await apiRequest(`/api/owner/pgs/${pgId}`, {
        method: "DELETE",
      });

      setMessage("PG listing deleted successfully.");

      setSelectedImages((previous) => {
        const updated = { ...previous };
        delete updated[pgId];
        return updated;
      });

      await loadOwnerPGs();
    } catch (err) {
      setError(err.message || "Unable to delete PG listing.");
    }
  }

  // Select multiple images
  function handleImageSelect(pgId, files) {
    const imageFiles = Array.from(files || []);

    if (imageFiles.some((file) => !file.type.startsWith("image/"))) {
      setError("Please select image files only.");
      return;
    }

    setError("");

    setSelectedImages((previous) => ({
      ...previous,
      [pgId]: imageFiles,
    }));
  }

  // Upload selected images
  async function handleImageUpload(pgId) {
    const files = selectedImages[pgId] || [];

    if (files.length === 0) {
      setError("Please select at least one image.");
      return;
    }

    setUploadingId(pgId);
    setError("");
    setMessage("");

    let uploadedCount = 0;

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        await apiRequest(`/api/owner/pgs/${pgId}/images`, {
          method: "POST",
          body: formData,
        });

        uploadedCount++;
      }

      setMessage(`${uploadedCount} image(s) uploaded successfully.`);

      setSelectedImages((previous) => ({
        ...previous,
        [pgId]: [],
      }));

      await loadOwnerPGs();
    } catch (err) {
      setError(
        `${uploadedCount} image(s) uploaded. ${err.message || "The remaining images could not be uploaded."}`
      );

      await loadOwnerPGs();
    } finally {
      setUploadingId(null);
    }
  }

  // Delete individual image
  async function handleDeleteImage(pgId, imageId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmed) return;

    setDeletingImageId(imageId);
    setError("");
    setMessage("");

    try {
      await apiRequest(
        `/api/owner/pgs/${pgId}/images/${imageId}`,
        {
          method: "DELETE",
        }
      );

      setMessage("Image deleted successfully.");
      await loadOwnerPGs();
    } catch (err) {
      setError(err.message || "Unable to delete image.");
    } finally {
      setDeletingImageId(null);
    }
  }
  

  // Load user's favorite PGs
  async function loadFavorites() {
    setFavoritesLoading(true);
    setFavoritesError("");

    try {
      const data = await apiRequest("/api/favorites");
      setFavorites(data || []);
    } catch (err) {
      setFavoritesError(err.message || "Unable to load favorites.");
    } finally {
      setFavoritesLoading(false);
    }
  }

  // Remove a PG from favorites
  async function handleRemoveFavorite(pgId) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this PG from favorites?"
    );

    if (!confirmed) return;

    setRemovingFavoriteId(pgId);
    setFavoritesError("");
    setFavoritesMessage("");

    try {
      await apiRequest(`/api/favorites/${pgId}`, {
        method: "DELETE",
      });

      setFavorites((previous) =>
        previous.filter((favorite) => favorite.pgId !== pgId)
      );

      setFavoritesMessage("PG removed from favorites successfully.");
    } catch (err) {
      setFavoritesError(err.message || "Unable to remove favorite.");
    } finally {
      setRemovingFavoriteId(null);
    }
  }

  // Delete Account
async function handleDeleteAccount() {
  const confirmed = window.confirm(
    "Are you sure you want to delete your account? This action cannot be undone."
  );

  if (!confirmed) return;

  try {
    await apiRequest("/api/users/delete-account", {
      method: "DELETE",
    });

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Your account has been deleted successfully.");

    window.location.href = "/login";
  } catch (err) {
    alert(err.message || "Unable to delete account.");
  }
}


  if (!user) {
    return (
      <div className="dashboard-container">
        <h2>Please log in to view your dashboard.</h2>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user.name}!</h1>
          <p>
            {user.role === "OWNER"
              ? "Manage your PG accommodations."
              : "Find and manage your accommodation."}
          </p>
        </div>

        <span className="dashboard-role">
          {user.role}
        </span>
      </div>

      {/* Profile Information */}
      <div className="dashboard-profile">
        <h2>Account Information</h2>

        <div className="profile-details">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Account Type:</strong> {user.role}</p>

          {user.role === "OWNER" && (
            <p>
              <strong>Approval Status:</strong>{" "}
              <span className={`status-${(user.ownerStatus || "PENDING").toLowerCase()}`}>
                {user.ownerStatus || "PENDING"}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Delete Account */}
      <div className="dashboard-profile">
        <h2>Account Settings</h2>
        <p>Deleting your account will permanently remove your account and associated data.</p>

        <button
          type="button"
          className="delete-button"
          onClick={handleDeleteAccount}
        >
          Delete My Account
        </button>
      </div>

      {/* USER DASHBOARD */}

      
      {/* USER DASHBOARD */}
      {user.role === "USER" && (
        <>
          <h2 className="dashboard-section-title">My Activities</h2>

          <div className="dashboard-actions">
            <div className="dashboard-action-card">
              <span>🏠</span>
              <h3>Browse PGs</h3>
              <p>Explore available PG accommodations.</p>
              <Link to="/browse-pgs">Browse Now</Link>
            </div>

            <div className="dashboard-action-card">
              <span>❤️</span>
              <h3>My Favorites</h3>
              <p>{favorites.length} saved PG(s)</p>
              <a href="#my-favorites">View Favorites</a>
            </div>
          </div>

          <section className="my-favorites-section" id="my-favorites">
            <h2>❤️ My Favorite PGs</h2>

            {favoritesMessage && (
              <p className="dashboard-success">{favoritesMessage}</p>
            )}

            {favoritesError && (
              <p className="dashboard-error">{favoritesError}</p>
            )}

            {favoritesLoading ? (
              <p>Loading your favorite PGs...</p>
            ) : favorites.length === 0 ? (
              <p>You haven't saved any PGs yet. Browse PGs and add your favorites!</p>
            ) : (
              <div className="favorites-grid">
                {favorites.map((favorite) => (
                  <div className="favorite-card" key={favorite.id}>
                    <div className="favorite-card-icon">🏠</div>

                    <h3>{favorite.pgName}</h3>

                    <p>
                      <strong>Location:</strong> {favorite.location}
                    </p>

                    <p>
                      <strong>Rent:</strong> ₹
                      {Number(favorite.rent).toLocaleString("en-IN")}/month
                    </p>

                    <p>
                      <strong>Room Type:</strong> {favorite.roomType}
                    </p>

                    <p className="favorite-added-date">
                      Saved on:{" "}
                      {favorite.addedAt
                        ? new Date(favorite.addedAt).toLocaleDateString("en-IN")
                        : "N/A"}
                    </p>

                    <div className="favorite-card-actions">
                      <Link to={`/pg/${favorite.pgId}`}>
                        View PG
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleRemoveFavorite(favorite.pgId)}
                        disabled={removingFavoriteId === favorite.pgId}
                      >
                        {removingFavoriteId === favorite.pgId
                          ? "Removing..."
                          : "Remove"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <BookingSection role="USER" />
        </>
      )}


      {/* OWNER DASHBOARD */}
      {user.role === "OWNER" && (
        <>
          <h2 className="dashboard-section-title">
            Owner Dashboard
          </h2>

          {user.ownerStatus !== "APPROVED" ? (
            <div className="owner-status-card">
              <h3>Account Approval Pending</h3>
              <p>
                Your owner account must be approved by the admin
                before you can manage PG listings.
              </p>
            </div>
          ) : (
            <>

              {/* Owner Summary */}
              <div className="owner-summary-card">
                <div>
                  <h3>My PG Listings</h3>
                  <p>Your accommodation listings</p>
                </div>

                <strong>{pgList.length}</strong>
              </div>

              {/* Add / Edit PG Form */}
              <section
                className="pg-management-form"
                id="pg-management-form"
              >
                <h2>
                  {editingId !== null
                    ? "Edit PG Listing"
                    : "Add New PG"}
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="pg-form-grid">

                    <div className="pg-form-field">
                      <label htmlFor="name">PG Name</label>
                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Example: Sunrise Boys PG"
                        required
                      />
                    </div>

                    <div className="pg-form-field">
                      <label htmlFor="address">Full Address</label>
                      <input
                        id="address"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="Enter full address"
                        required
                      />
                    </div>

                    <div className="pg-form-field">
                      <label htmlFor="location">Location / Area</label>
                      <input
                        id="location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="Example: KPHB, Hyderabad"
                        required
                      />
                    </div>

                    <div className="pg-form-field">
                      <label htmlFor="rent">Monthly Rent (₹)</label>
                      <input
                        id="rent"
                        name="rent"
                        type="number"
                        min="1"
                        step="0.01"
                        value={form.rent}
                        onChange={handleChange}
                        placeholder="Example: 8500"
                        required
                      />
                    </div>

                    <div className="pg-form-field">
                      <label htmlFor="roomType">Room Type</label>
                      <select
                        id="roomType"
                        name="roomType"
                        value={form.roomType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select room type</option>
                        <option value="SINGLE SHARING">
                          Single Sharing
                        </option>
                        <option value="DOUBLE SHARING">
                          Double Sharing
                        </option>
                        <option value="TRIPLE SHARING">
                          Triple Sharing
                        </option>
                      </select>
                    </div>

                    <div className="pg-form-field">
                      <label htmlFor="facilities">Facilities</label>
                      <input
                        id="facilities"
                        name="facilities"
                        value={form.facilities}
                        onChange={handleChange}
                        placeholder="WiFi, Food, Laundry, Parking"
                        required
                      />
                    </div>

                    <div className="pg-form-field pg-form-full">
                      <label htmlFor="description">Description</label>
                      <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe your PG accommodation..."
                        rows="4"
                        required
                      />
                    </div>

                  </div>

                  <div className="pg-form-buttons">
                    <button type="submit" disabled={saving}>
                      {saving
                        ? "Saving..."
                        : editingId !== null
                          ? "Update PG"
                          : "Add PG"}
                    </button>

                    {editingId !== null && (
                      <button
                        type="button"
                        className="cancel-button"
                        onClick={resetForm}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>
              </section>

              {/* Success and Error Messages */}
              {message && (
                <p className="dashboard-success">{message}</p>
              )}

              {error && (
                <p className="dashboard-error">{error}</p>
              )}

              {/* Owner PG Listings */}
              <section className="owner-listings-section">
                <h2>Your PG Listings</h2>

                {loading ? (
                  <p>Loading your PG listings...</p>
                ) : pgList.length === 0 ? (
                  <p>You haven't added any PG listings yet.</p>
                ) : (
                  <div className="owner-listings">

                    {pgList.map((pg) => (
                      <div className="owner-listing-card" key={pg.id}>

                        <div className="owner-listing-heading">
                          <h3>{pg.name}</h3>

                          <span
                            className={`pg-status status-${(pg.approvalStatus || "PENDING").toLowerCase()}`}
                          >
                            {pg.approvalStatus || "PENDING"}
                          </span>
                        </div>

                        {/* Uploaded Images */}
                        <div className="owner-image-section">
                          <h4>PG Images</h4>

                          {pgImages[pg.id]?.length > 0 ? (
                            <div className="owner-image-gallery">

                              {pgImages[pg.id].map((image) => (
                                <div
                                  className="owner-image-item"
                                  key={image.id}
                                >
                                  <img
                                    src={`${API_BASE_URL}${image.imageUrl}`}
                                    alt={image.imageName || pg.name}
                                  />

                                  <button
                                    type="button"
                                    className="delete-image-button"
                                    disabled={deletingImageId === image.id}
                                    onClick={() =>
                                      handleDeleteImage(pg.id, image.id)
                                    }
                                  >
                                    {deletingImageId === image.id
                                      ? "Deleting..."
                                      : "Delete Image"}
                                  </button>
                                </div>
                              ))}

                            </div>
                          ) : (
                            <p className="no-pg-images">
                              No images uploaded yet.
                            </p>
                          )}
                        </div>

                        {/* Image Upload */}
                        <div className="pg-image-upload">
                          <h4>Upload PG Images</h4>

                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(event) =>
                              handleImageSelect(
                                pg.id,
                                event.target.files
                              )
                            }
                          />

                          {selectedImages[pg.id]?.length > 0 && (
                            <>
                              <p>
                                {selectedImages[pg.id].length} image(s) selected.
                              </p>

                              <div className="image-preview-list">
                                {selectedImages[pg.id].map((file, index) => (
                                  <img
                                    key={`${file.name}-${index}`}
                                    src={URL.createObjectURL(file)}
                                    alt={`Preview ${index + 1}`}
                                  />
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleImageUpload(pg.id)}
                                disabled={uploadingId === pg.id}
                              >
                                {uploadingId === pg.id
                                  ? "Uploading..."
                                  : "Upload Images"}
                              </button>
                            </>
                          )}
                        </div>

                        {/* PG Information */}
                        <p>{pg.address}</p>
                        <p>
                          <strong>Location:</strong> {pg.location}
                        </p>
                        <p>
                          <strong>Rent:</strong> ₹{pg.rent}/month
                        </p>
                        <p>
                          <strong>Room Type:</strong> {pg.roomType}
                        </p>
                        <p>
                          <strong>Facilities:</strong> {pg.facilities}
                        </p>
                        <p>{pg.description}</p>

                        {/* Edit and Delete PG */}
                        <div className="owner-listing-buttons">
                          <button
                            type="button"
                            onClick={() => handleEdit(pg)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => handleDelete(pg.id)}
                          >
                            Delete PG
                          </button>
                        </div>

                      </div>
                    ))}

                  </div>
                )}
              </section>

              {/* Owner Booking Requests */}
              <BookingSection role="OWNER" />

            </>
          )}
        </>
      )}

    </div>
  );
}

export default Dashboard;
