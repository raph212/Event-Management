import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiRefreshCw, FiImage, FiVideo, FiUpload, FiX, FiEdit2, FiTrash2,
  FiStar, FiSearch, FiGrid, FiList, FiPlus, FiTag, FiCalendar,
} from "react-icons/fi";
import AdminLayout from "../../components/admin/AdminLayout";
import AdminPageShell from "./components/AdminPageShell";
import { getAuthHeaders, safeArray } from "../../components/admin/adminHelpers";
import { GALLERY_CATEGORIES, getStoredToken } from "../../utils/constants";
import api from "../../api/axios";
import toast from "react-hot-toast";

const initialFormState = {
  title: "",
  description: "",
  category: "all",
  eventDate: "",
  isFeatured: false,
  tags: "",
};

export default function ManageGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(initialFormState);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const fileInputRef = useRef(null);
  const dropZoneRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Fetch gallery items
  const fetchGallery = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterCategory !== "all") params.append("category", filterCategory);
      if (searchQuery) params.append("search", searchQuery);
      params.append("limit", "100");

      const { data } = await api.get(`/gallery?${params.toString()}`, {
        headers: getAuthHeaders(),
      });
      setItems(safeArray(data));
    } catch (error) {
      console.error("Failed to fetch gallery:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, [filterCategory, searchQuery]);

  // Handle drag and drop
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }, []);

  // Handle file selection
  const handleFileSelect = (file) => {
    const validTypes = [
      "image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp",
      "video/mp4", "video/mpeg", "video/quicktime", "video/webm",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file type. Please upload an image or video.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      toast.error("File size exceeds 50MB limit.");
      return;
    }
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  // Upload media to server
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile || !form.title) {
      toast.error("Please provide a title and select a file.");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("media", selectedFile);
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("isFeatured", form.isFeatured);
    formData.append("tags", form.tags);
    if (form.eventDate) formData.append("eventDate", form.eventDate);

    try {
      const token = getStoredToken();
      await api.post("/gallery", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percent);
        },
      });

      toast.success("Gallery item uploaded successfully!");
      resetForm();
      setShowUploadModal(false);
      fetchGallery();
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error(error.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  // Update gallery item
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!form.title) {
      toast.error("Please provide a title.");
      return;
    }

    setUploading(true);
    const formData = new FormData();

    if (selectedFile) {
      formData.append("media", selectedFile);
    }
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("isFeatured", form.isFeatured);
    formData.append("tags", form.tags);
    if (form.eventDate) formData.append("eventDate", form.eventDate);

    try {
      const token = getStoredToken();
      await api.put(`/gallery/${editingItem._id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Gallery item updated successfully!");
      resetForm();
      setShowEditModal(false);
      setEditingItem(null);
      fetchGallery();
    } catch (error) {
      console.error("Update failed:", error);
      toast.error(error.response?.data?.message || "Update failed.");
    } finally {
      setUploading(false);
    }
  };

  // Delete gallery item
  const handleDelete = async (id) => {
    try {
      await api.delete(`/gallery/${id}`, { headers: getAuthHeaders() });
      toast.success("Gallery item deleted successfully!");
      setDeleteConfirm(null);
      fetchGallery();
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete item.");
    }
  };

  // Toggle featured status
  const toggleFeatured = async (item) => {
    try {
      await api.put(
        `/gallery/${item._id}`,
        { isFeatured: !item.isFeatured },
        { headers: getAuthHeaders() }
      );
      toast.success(item.isFeatured ? "Removed from featured" : "Added to featured");
      fetchGallery();
    } catch (error) {
      toast.error("Failed to update featured status");
    }
  };

  // Open edit modal
  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      title: item.title || "",
      description: item.description || "",
      category: item.category || "all",
      eventDate: item.eventDate ? item.eventDate.split("T")[0] : "",
      isFeatured: item.isFeatured || false,
      tags: (item.tags || []).join(", "),
    });
    setSelectedFile(null);
    setPreviewUrl(item.mediaUrl || item.image || null);
    setShowEditModal(true);
  };

  // Reset form
  const resetForm = () => {
    setForm(initialFormState);
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploadProgress(0);
  };

  // Get media display URL
  const getMediaUrl = (item) => {
    return item.mediaUrl || item.image || "";
  };

  // Get thumbnail URL for videos
  const getThumbnailUrl = (item) => {
    if (item.mediaType === "video" && item.thumbnailUrl) {
      return item.thumbnailUrl;
    }
    return getMediaUrl(item);
  };

  const isVideoType = (item) => {
    return item.mediaType === "video";
  };

  return (
    <AdminLayout title="Gallery" description="Manage your luxury media gallery.">
      <AdminPageShell
        title="Visual Library"
        description="Upload, manage, and organize your premium event media collection."
        actions={
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={fetchGallery}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 transition-colors"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowUploadModal(true);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-yellow-600 px-5 py-2.5 text-sm font-semibold text-dark-900 hover:shadow-lg hover:shadow-gold/20 transition-all"
            >
              <FiUpload />
              Upload Media
            </button>
          </div>
        }
      >
        {/* Filters Bar */}
        <div className="glass-card rounded-2xl border border-white/10 bg-white/5 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search gallery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Category Filter */}
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-gold/50"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-dark-900">
                    {cat.label}
                  </option>
                ))}
              </select>

              {/* View Mode Toggle */}
              <div className="flex rounded-xl border border-white/10 overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2.5 ${viewMode === "grid" ? "bg-gold text-dark-900" : "bg-white/5 text-white/60 hover:text-white"}`}
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2.5 ${viewMode === "list" ? "bg-gold text-dark-900" : "bg-white/5 text-white/60 hover:text-white"}`}
                >
                  <FiList />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Content */}
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-white/5 rounded w-1/3" />
                  <div className="h-5 bg-white/5 rounded w-2/3" />
                  <div className="h-3 bg-white/5 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <FiImage className="mx-auto text-6xl text-white/20 mb-4" />
            <h3 className="text-xl font-semibold text-white/60 mb-2">No Gallery Items</h3>
            <p className="text-white/40 mb-6">Upload your first media item to get started.</p>
            <button
              onClick={() => {
                resetForm();
                setShowUploadModal(true);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-yellow-600 px-6 py-3 text-sm font-semibold text-dark-900"
            >
              <FiUpload /> Upload Media
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {items.map((item, index) => (
              <motion.article
                key={item._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-gold/30 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {getMediaUrl(item) ? (
                    isVideoType(item) ? (
                      <div className="w-full h-full relative">
                        <video
                          src={getMediaUrl(item)}
                          poster={getThumbnailUrl(item)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          preload="metadata"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/20">
                            <FiVideo className="text-white text-xl ml-0.5" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={getMediaUrl(item)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    )
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gold/20 via-white/5 to-black/40 flex items-center justify-center">
                      <FiImage className="text-5xl text-gold-light/80" />
                    </div>
                  )}

                  {/* Featured Badge */}
                  {item.isFeatured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-gold/90 text-dark-900 px-2.5 py-1 rounded-full text-xs font-semibold">
                      <FiStar className="fill-current" /> Featured
                    </div>
                  )}

                  {/* Media Type Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    {isVideoType(item) ? <FiVideo /> : <FiImage />}
                    {isVideoType(item) ? "Video" : "Photo"}
                  </div>

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex items-center gap-2 w-full">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFeatured(item);
                        }}
                        className={`p-2 rounded-xl transition-colors ${
                          item.isFeatured
                            ? "bg-gold text-dark-900"
                            : "bg-white/20 text-white hover:bg-gold hover:text-dark-900"
                        }`}
                        title={item.isFeatured ? "Remove from featured" : "Add to featured"}
                      >
                        <FiStar className={item.isFeatured ? "fill-current" : ""} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(item);
                        }}
                        className="p-2 rounded-xl bg-white/20 text-white hover:bg-blue-500 transition-colors"
                        title="Edit"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirm(item);
                        }}
                        className="p-2 rounded-xl bg-white/20 text-white hover:bg-red-500 transition-colors"
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-gold-light/60 mb-1">
                    {GALLERY_CATEGORIES.find((c) => c.id === item.category)?.label || item.category}
                  </p>
                  <h3 className="text-lg font-semibold text-white truncate">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 text-sm text-white/55 line-clamp-2">{item.description}</p>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {item.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-white/50"
                        >
                          <FiTag className="text-[10px]" /> {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="text-xs text-white/30">+{item.tags.length - 3}</span>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {items.map((item, index) => (
              <motion.div
                key={item._id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-gold/30 transition-all"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  {getMediaUrl(item) ? (
                    isVideoType(item) ? (
                      <div className="w-full h-full relative bg-black/30 flex items-center justify-center">
                        <FiVideo className="text-white/50 text-2xl" />
                      </div>
                    ) : (
                      <img
                        src={getMediaUrl(item)}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <FiImage className="text-white/30 text-xl" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {item.isFeatured && (
                      <FiStar className="text-gold fill-gold text-sm" />
                    )}
                    <h3 className="font-semibold text-white truncate">{item.title}</h3>
                  </div>
                  <p className="text-sm text-white/40 mt-0.5">
                    {GALLERY_CATEGORIES.find((c) => c.id === item.category)?.label || item.category}
                    {item.eventDate && ` · ${new Date(item.eventDate).toLocaleDateString("en-IN")}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFeatured(item)}
                    className={`p-2 rounded-lg transition-colors ${
                      item.isFeatured ? "text-gold" : "text-white/30 hover:text-gold"
                    }`}
                  >
                    <FiStar className={item.isFeatured ? "fill-current" : ""} />
                  </button>
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-2 rounded-lg text-white/40 hover:text-blue-400 transition-colors"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(item)}
                    className="p-2 rounded-lg text-white/40 hover:text-red-400 transition-colors"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AdminPageShell>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => !uploading && setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-800 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Upload Media</h2>
                <button
                  onClick={() => !uploading && setShowUploadModal(false)}
                  className="p-2 rounded-xl hover:bg-white/10 text-white/60"
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleUpload} className="p-6 space-y-6">
                {/* Drag & Drop Zone */}
                <div
                  ref={dropZoneRef}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                    isDragOver
                      ? "border-gold bg-gold/5"
                      : "border-white/20 hover:border-gold/50 hover:bg-white/5"
                  }`}
                >
                  {previewUrl ? (
                    <div className="space-y-4">
                      {selectedFile?.type?.startsWith("video/") ? (
                        <video
                          src={previewUrl}
                          className="max-h-48 mx-auto rounded-xl"
                          controls
                        />
                      ) : (
                        <img
                          src={previewUrl}
                          alt="Preview"
                          className="max-h-48 mx-auto rounded-xl object-cover"
                        />
                      )}
                      <p className="text-sm text-white/50">
                        {selectedFile?.name || "Media file"} — Click to change
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <FiUpload className="mx-auto text-4xl text-gold-light/60" />
                      <div>
                        <p className="text-white/70 font-medium">
                          Drag & drop your media here
                        </p>
                        <p className="text-sm text-white/40 mt-1">
                          or click to browse • Images & Videos up to 50MB
                        </p>
                      </div>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files[0]) handleFileSelect(e.target.files[0]);
                    }}
                  />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Media Title *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Enter media title"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe this media item"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30 resize-none"
                  />
                </div>

                {/* Category & Event Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50"
                      required
                    >
                      {GALLERY_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                        <option key={cat.id} value={cat.id} className="bg-dark-900">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      <FiCalendar className="inline mr-1" /> Event Date
                    </label>
                    <input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    <FiTag className="inline mr-1" /> Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    placeholder="e.g. luxury, royal, palace, decor"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30"
                  />
                </div>

                {/* Featured Toggle */}
                <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                  <div>
                    <h4 className="text-sm font-medium text-white">Featured Media</h4>
                    <p className="text-xs text-white/40 mt-0.5">
                      Featured items are highlighted in the gallery
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isFeatured: !form.isFeatured })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      form.isFeatured ? "bg-gold" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        form.isFeatured ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                {/* Upload Progress */}
                {uploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-white/60">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gold h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={uploading || !selectedFile || !form.title}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold to-yellow-600 text-dark-900 font-semibold hover:shadow-lg hover:shadow-gold/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <FiUpload />
                      Upload to Gallery
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => !uploading && setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-800 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Edit Gallery Item</h2>
                <button
                  onClick={() => !uploading && setShowEditModal(false)}
                  className="p-2 rounded-xl hover:bg-white/10 text-white/60"
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleUpdate} className="p-6 space-y-6">
                {/* Current Media Preview */}
                <div className="rounded-2xl overflow-hidden bg-white/5">
                  {previewUrl ? (
                    editingItem.mediaType === "video" || selectedFile?.type?.startsWith("video/") ? (
                      <video src={previewUrl} className="w-full max-h-48 object-cover" controls />
                    ) : (
                      <img src={previewUrl} alt={editingItem.title} className="w-full max-h-48 object-cover" />
                    )
                  ) : (
                    <div className="h-32 flex items-center justify-center">
                      <FiImage className="text-3xl text-white/20" />
                    </div>
                  )}
                </div>

                {/* Replace Media */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Replace Media (optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        handleFileSelect(e.target.files[0]);
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-gold file:text-dark-900 file:font-medium file:text-sm"
                  />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Media Title *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Enter media title"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe this media item"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30 resize-none"
                  />
                </div>

                {/* Category & Event Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50"
                      required
                    >
                      {GALLERY_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                        <option key={cat.id} value={cat.id} className="bg-dark-900">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      <FiCalendar className="inline mr-1" /> Event Date
                    </label>
                    <input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    <FiTag className="inline mr-1" /> Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    placeholder="e.g. luxury, royal, palace, decor"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 placeholder-white/30"
                  />
                </div>

                {/* Featured Toggle */}
                <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                  <div>
                    <h4 className="text-sm font-medium text-white">Featured Media</h4>
                    <p className="text-xs text-white/40 mt-0.5">
                      Featured items are highlighted in the gallery
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isFeatured: !form.isFeatured })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      form.isFeatured ? "bg-gold" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        form.isFeatured ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={uploading || !form.title}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold to-yellow-600 text-dark-900 font-semibold hover:shadow-lg hover:shadow-gold/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-800 border border-white/10 rounded-3xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                  <FiTrash2 className="text-2xl text-red-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Delete Gallery Item?</h3>
                <p className="text-white/50 text-sm mb-6">
                  Are you sure you want to delete "{deleteConfirm.title}"? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm._id)}
                    className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}