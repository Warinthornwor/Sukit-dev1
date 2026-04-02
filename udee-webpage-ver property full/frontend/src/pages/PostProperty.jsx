import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  MapPin,
  Bed,
  Bath,
  Car,
  Home,
  Layers,
  Tag,
  Plus,
  User,
  FileText,
  Image as ImageIcon,
  Phone,
  Mail,
  Building2,
  Smartphone,
  Calendar,
  DollarSign,
  Move,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const authH = () => ({ 'x-user-id': localStorage.getItem('userId') || '1' });

const PostProperty = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("property"); // 'property' or 'owner'
  const [formData, setFormData] = useState({
    listingType: "ขาย",
    propertyType: "คอนโด",
    project: "",
    address: "",
    city: "",
    province: "",
    latitude: null,
    longitude: null,
    bedroom: "",
    bathroom: "",
    parking: "",
    floor: "",
    area: "",
    price: "",
    rentPrice: "",
    title: "",
    description: "",

    // Owner/Agent Info
    posterType: "owner", // 'owner' or 'agent'
    ownerType: "person", // 'person' or 'company'
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
    lineId: "",

    // Title Deed Info
    titleDeedOwner: "",
    roomNo: "",
    houseNo: "",
    ownerPhone: "", // For agents
    contractEndDate: "", // For agents
  });

  const [images, setImages] = useState([]); // [{ id, url, file }]
  const [video, setVideo] = useState(null); // { url, file }
  const [previewMediaTab, setPreviewMediaTab] = useState("image"); // 'image' | 'video'
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      id: URL.createObjectURL(file),
      url: URL.createObjectURL(file),
      file,
    }));
    setImages((prev) => {
      const updated = [...prev, ...newImages];
      setActiveImageIndex(updated.length - newImages.length); // focus first new
      return updated;
    });
    e.target.value = null; // allow re-selecting same file
  };

  const handleRemoveImage = (id) => {
    setImages((prev) => {
      const updated = prev.filter((img) => img.id !== id);
      setActiveImageIndex((i) => Math.min(i, Math.max(0, updated.length - 1)));
      return updated;
    });
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setVideo({ url: URL.createObjectURL(file), file });
    e.target.value = null;
  };

  const handleRemoveVideo = () => setVideo(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdPropertyId, setCreatedPropertyId] = useState(null);

  const propertyTypeMap = {
    คอนโด: "CONDO",
    บ้านเดี่ยว: "HOUSE",
    ทาวน์เฮ้าส์: "TOWNHOUSE",
    ที่ดิน: "LAND",
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      setSubmitError("");

      const payload = new FormData();
      const listingPrice = (formData.listingType === "เช่า" ? formData.rentPrice : formData.price) || formData.price || formData.rentPrice;

      payload.append("title", formData.title);
      payload.append("description", formData.description);
      payload.append("price", String(listingPrice || "0"));
      payload.append("type", propertyTypeMap[formData.propertyType] || "CONDO");
      payload.append("bedrooms", String(formData.bedroom || ""));
      payload.append("bathrooms", String(formData.bathroom || ""));
      payload.append("area", String(formData.area || ""));
      payload.append("address", formData.address || formData.project || "ไม่ระบุที่อยู่");
      payload.append("city", formData.city || "Bangkok");
      payload.append("province", formData.province || "Bangkok");
      payload.append("status", "PENDING");
      if (formData.latitude != null) payload.append("latitude", String(formData.latitude));
      if (formData.longitude != null) payload.append("longitude", String(formData.longitude));

      images.forEach((img) => {
        if (img.file) payload.append("images", img.file);
      });

      const res = await fetch(`${API_BASE}/properties`, {
        method: 'POST',
        headers: authH(),
        body: payload,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || 'ไม่สามารถบันทึกประกาศได้');
      }
      const created = await res.json();
      setCreatedPropertyId(created.id);
      setShowSuccess(true);
    } catch (err) {
      setSubmitError(err.message || "ไม่สามารถบันทึกประกาศได้");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLocationChange = (lat, lng, address) => {
    setFormData((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
      ...(address && !prev.address ? { address } : {}),
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-50 pt-24 pb-12 font-['Prompt']">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
          <span>หน้าหลัก</span>
          <span>&gt;</span>
          <span>ลงประกาศ</span>
          <span>&gt;</span>
          <span className="font-medium text-zinc-900">เจ้าของประกาศ</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Form */}
          <div className="bg-white rounded-3xl shadow-sm border border-zinc-100 overflow-hidden h-fit">
            {/* Tabs */}
            <div className="flex border-b border-zinc-100">
              <button
                onClick={() => setActiveTab("property")}
                className={`flex-1 py-5 text-center font-medium text-sm relative transition-colors ${activeTab === "property" ? "text-[#B294D6]" : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50"}`}
              >
                ข้อมูลทรัพย์
                {activeTab === "property" && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#B294D6] rounded-t-full"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab("owner")}
                className={`flex-1 py-5 text-center font-medium text-sm relative transition-colors ${activeTab === "owner" ? "text-[#B294D6]" : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50"}`}
              >
                เจ้าของประกาศ
                {activeTab === "owner" && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#B294D6] rounded-t-full"></div>
                )}
              </button>
            </div>

            <div className="p-6 md:p-8">
              {activeTab === "property" ? (
                <PropertyForm
                  formData={formData}
                  handleInputChange={handleInputChange}
                  onNext={() => setActiveTab("owner")}
                  submitError={submitError}
                />
              ) : (
                <OwnerForm
                  formData={formData}
                  handleInputChange={handleInputChange}
                  setFormData={setFormData}
                  onBack={() => setActiveTab("property")}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              )}
            </div>
          </div>

          {/* Hidden file inputs */}
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageUpload}
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleVideoUpload}
          />

          {/* Right Column: Preview */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-3xl shadow-lg shadow-zinc-200/50 border border-zinc-100 overflow-hidden sticky top-28">
              <div className="p-6 border-b border-zinc-100 text-center bg-zinc-50/50">
                <h3 className="font-medium text-zinc-900">
                  พรีวิวหน้าประกาศของคุณ
                </h3>
                <div className="flex justify-center gap-6 mt-4 text-sm font-medium">
                  <button
                    onClick={() => setPreviewMediaTab("image")}
                    className={`pb-1 transition-colors ${
                      previewMediaTab === "image"
                        ? "text-[#B294D6] border-b-2 border-[#B294D6]"
                        : "text-zinc-400 hover:text-zinc-600"
                    }`}
                  >
                    รูปภาพ
                  </button>
                  <button
                    onClick={() => setPreviewMediaTab("video")}
                    className={`pb-1 transition-colors ${
                      previewMediaTab === "video"
                        ? "text-[#B294D6] border-b-2 border-[#B294D6]"
                        : "text-zinc-400 hover:text-zinc-600"
                    }`}
                  >
                    วิดีโอ
                  </button>
                </div>
              </div>
              <div className="p-6">
                <PreviewSection
                  formData={formData}
                  mediaTab={previewMediaTab}
                  images={images}
                  video={video}
                  activeImageIndex={activeImageIndex}
                  setActiveImageIndex={setActiveImageIndex}
                  onAddImage={() => imageInputRef.current?.click()}
                  onRemoveImage={handleRemoveImage}
                  onAddVideo={() => videoInputRef.current?.click()}
                  onRemoveVideo={handleRemoveVideo}
                  onLocationChange={handleLocationChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Success Modal ── */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 flex flex-col items-center text-center animate-fade-in-right">
            <div className="w-20 h-20 rounded-full bg-[#B294D6]/10 flex items-center justify-center mb-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B294D6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2 className="text-xl font-medium text-zinc-900 mb-2">
              ลงประกาศสำเร็จ!
            </h2>
            <p className="text-sm text-zinc-500 mb-6 leading-relaxed">
              ประกาศของคุณถูกบันทึกเรียบร้อยแล้ว
            </p>
            <button
              onClick={() => {
                setShowSuccess(false);
                if (createdPropertyId) {
                  navigate(`/property/${createdPropertyId}`);
                }
              }}
              className="w-full py-3.5 bg-[#B294D6] text-white rounded-xl font-medium hover:bg-[#9a7bc0] transition-all"
            >
              ดูประกาศ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Reusable Components
const FormInput = ({ label, required, icon: Icon, className, ...props }) => (
  <div className={`space-y-1.5 ${className}`}>
    <label className="text-xs font-medium text-zinc-700 flex items-center gap-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative group">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
          <Icon size={18} strokeWidth={1.5} />
        </div>
      )}
      <input
        className={`w-full p-3.5 ${Icon ? "pl-11" : ""} bg-white border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300`}
        {...props}
      />
    </div>
  </div>
);

const FormSelect = ({ label, required, children, name, value, onChange }) => {
  const [open, setOpen] = useState(false);

  const options = React.Children.toArray(children);

  const selectedOption = options.find(
    (opt) => opt.props.value === value
  );

  const handleSelect = (val) => {
    onChange({
      target: {
        name,
        value: val,
      },
    });
    setOpen(false);
  };

  return (
    <div className="space-y-1.5 relative">
      <label className="text-xs font-medium text-zinc-700 flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Select Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full p-3.5 bg-white border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all flex justify-between items-center"
      >
        {selectedOption?.props.children}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-zinc-200 rounded-xl shadow-lg overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt.props.value}
              onClick={() => handleSelect(opt.props.value)}
              className={`px-4 py-2 text-sm cursor-pointer transition-colors
              ${
                value === opt.props.value
                  ? "bg-[#9a7bc0] text-white"
                  : "hover:bg-[#9a7bc0] hover:text-white"
              }`}
            >
              {opt.props.children}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const PropertyForm = ({ formData, handleInputChange, onNext, submitError }) => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in-left">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-[#B294D6]/10 flex items-center justify-center text-[#B294D6]">
          <Home size={20} />
        </div>
        <h2 className="text-xl font-medium text-zinc-900">กรอกข้อมูลอสังหาฯ</h2>
      </div>

      {/* Listing Type & Property Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormSelect
          label="ประเภทประกาศ"
          required
          name="listingType"
          value={formData.listingType}
          onChange={handleInputChange}
        >
          <option value="ขาย" className="hover:bg-[#9a7bc0]">
            ขาย
          </option>
          <option value="เช่า" className="hover:bg-[#9a7bc0]">
            เช่า
          </option>
          <option value="ขายและเช่า" className="hover:bg-[#9a7bc0]">
            ขายและเช่า
          </option>
        </FormSelect>

        <FormSelect
          label="ประเภทของทรัพย์"
          required
          name="propertyType"
          value={formData.propertyType}
          onChange={handleInputChange}
        >
          <option value="คอนโด" className="hover:bg-[#9a7bc0]">
            คอนโด
          </option>
          <option value="บ้านเดี่ยว" className="hover:bg-[#9a7bc0]">
            บ้านเดี่ยว
          </option>
          <option value="ทาวน์เฮ้าส์" className="hover:bg-[#9a7bc0]">
            ทาวน์เฮ้าส์
          </option>
          <option value="ที่ดิน" className="hover:bg-[#9a7bc0]">
            ที่ดิน
          </option>
        </FormSelect>
      </div>

      {/* Project */}
      <FormInput
        label="โครงการ"
        required
        icon={Building2}
        name="project"
        value={formData.project}
        onChange={handleInputChange}
        placeholder="ค้นหาโครงการ (พิมพ์ชื่อโครงการ...)"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="เมือง"
          required
          icon={MapPin}
          name="city"
          value={formData.city}
          onChange={handleInputChange}
          placeholder="เช่น Bangkok"
        />
        <FormInput
          label="จังหวัด"
          required
          icon={MapPin}
          name="province"
          value={formData.province}
          onChange={handleInputChange}
          placeholder="เช่น Bangkok"
        />
      </div>

      <FormInput
        label="ที่อยู่"
        required
        icon={MapPin}
        name="address"
        value={formData.address}
        onChange={handleInputChange}
        placeholder="เช่น 123 ถนนสุขุมวิท แขวงคลองตัน"
      />

      {/* Bed / Bath */}
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="ห้องนอน"
          required
          icon={Bed}
          type="number"
          name="bedroom"
          value={formData.bedroom}
          onChange={handleInputChange}
          placeholder="0"
        />
        <FormInput
          label="ห้องน้ำ"
          required
          icon={Bath}
          type="number"
          name="bathroom"
          value={formData.bathroom}
          onChange={handleInputChange}
          placeholder="0"
        />
      </div>

      {/* Parking */}
      <FormInput
        label="ที่จอดรถ"
        icon={Car}
        type="number"
        name="parking"
        value={formData.parking}
        onChange={handleInputChange}
        placeholder="0"
      />

      {/* Floor / Area */}
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="ชั้น"
          required
          icon={Layers}
          type="text"
          name="floor"
          value={formData.floor}
          onChange={handleInputChange}
          placeholder="เช่น 12A"
        />
        <FormInput
          label="พื้นที่ใช้สอย (ตร.ม.)"
          required
          icon={Move}
          type="number"
          name="area"
          value={formData.area}
          onChange={handleInputChange}
          placeholder="0"
        />
      </div>

      {/* Price */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="ราคาขายสุทธิ (บาท)"
          required
          icon={DollarSign}
          type="text"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          placeholder="0.00"
        />
        <FormInput
          label="ค่าเช่า (บาท/เดือน)"
          required
          icon={DollarSign}
          type="text"
          name="rentPrice"
          value={formData.rentPrice}
          onChange={handleInputChange}
          placeholder="0.00"
        />
      </div>

      <div className="h-px bg-zinc-100 my-2"></div>

      {/* Title */}
      <FormInput
        label="หัวข้อประกาศ"
        required
        icon={Tag}
        type="text"
        name="title"
        value={formData.title}
        onChange={handleInputChange}
        placeholder="เช่น ขายคอนโดหรู ใจกลางเมือง ใกล้ BTS..."
      />

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-zinc-700 flex items-center gap-1">
          รายละเอียด <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows="5"
          className="w-full p-3.5 bg-white border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all resize-none placeholder:text-zinc-300 hover:border-zinc-300"
          placeholder="ระบุรายละเอียดที่น่าสนใจของอสังหาฯ ของคุณ..."
        ></textarea>
      </div>

      <button
        onClick={onNext}
        className="mt-4 w-full py-4 bg-[#B294D6] text-white rounded-xl font-medium hover:bg-[#9a7bc0] hover:shadow-lg hover:shadow-[#B294D6]/30 transition-all active:scale-[0.98]"
      >
        บันทึกและต่อไป
      </button>
      {submitError && <p className="text-sm text-red-500">{submitError}</p>}
    </div>
  );
};

const OwnerForm = ({
  formData,
  handleInputChange,
  setFormData,
  onBack,
  onSubmit,
  isSubmitting,
}) => {
  const isAgent = formData.posterType === "agent";
  const isCompany = formData.ownerType === "company";
  const [documents, setDocuments] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const docInputRef = useRef(null);

  const addDocuments = (files) => {
    const valid = Array.from(files).filter((f) => f.size <= 5 * 1024 * 1024);
    const newDocs = valid.map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      size: file.size,
      file,
    }));
    setDocuments((prev) => [...prev, ...newDocs]);
  };

  const handleDocDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    addDocuments(e.dataTransfer.files);
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in-right">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-[#B294D6]/10 flex items-center justify-center text-[#B294D6]">
          <User size={20} />
        </div>
        <h2 className="text-xl font-medium text-zinc-900">ข้อมูลผู้ลงประกาศ</h2>
      </div>

      {/* Poster Type Switch */}
      <div className="flex bg-zinc-100 p-1.5 rounded-xl">
        <button
          onClick={() =>
            setFormData((prev) => ({ ...prev, posterType: "owner" }))
          }
          className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${!isAgent ? "bg-white text-[#643A97] shadow-sm" : "text-zinc-500 hover:text-zinc-700"}`}
        >
          เจ้าของทรัพย์
        </button>
        <button
          onClick={() =>
            setFormData((prev) => ({ ...prev, posterType: "agent" }))
          }
          className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${isAgent ? "bg-white text-[#643A97] shadow-sm" : "text-zinc-500 hover:text-zinc-700"}`}
        >
          นายหน้า ตัวแทน
        </button>
      </div>

      {/* Agent Text Hint */}
      {isAgent && (
        <p className="text-xs text-zinc-400 text-center bg-zinc-50 py-2 rounded-lg border border-zinc-100">
          ℹ️ แบบฟอร์มนี้สำหรับนายหน้าหรือตัวแทน
        </p>
      )}

      {/* Owner Type (Only for Owner) */}
      {!isAgent && (
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-700">
            ถือครองในนาม
          </label>
          <div className="flex bg-zinc-100 p-1.5 rounded-xl w-full">
            <button
              onClick={() =>
                setFormData((prev) => ({ ...prev, ownerType: "person" }))
              }
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${!isCompany ? "bg-white text-[#643A97] shadow-sm" : "text-zinc-500 hover:text-zinc-700"}`}
            >
              บุคคลธรรมดา
            </button>
            <button
              onClick={() =>
                setFormData((prev) => ({ ...prev, ownerType: "company" }))
              }
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${isCompany ? "bg-white text-[#643A97] shadow-sm" : "text-zinc-500 hover:text-zinc-700"}`}
            >
              นิติบุคคล
            </button>
          </div>
        </div>
      )}

      {/* Company Name (Only for Company Owner) */}
      {!isAgent && isCompany && (
        <FormInput
          label="ชื่อบริษัท"
          required
          icon={Building2}
          name="companyName"
          value={formData.companyName}
          onChange={handleInputChange}
        />
      )}

      {/* Contact Info */}
      <FormInput
        label={isAgent ? "ชื่อผู้ลงประกาศ / ผู้ติดต่อ" : "ชื่อผู้ติดต่อ"}
        required
        icon={User}
        name="contactName"
        value={formData.contactName}
        onChange={handleInputChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="เบอร์ติดต่อ"
          required
          icon={Phone}
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
        />
        <FormInput
          label="Email"
          required
          icon={Mail}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
        />
      </div>

      <FormInput
        label="ID Line"
        required
        icon={Smartphone}
        name="lineId"
        value={formData.lineId}
        onChange={handleInputChange}
      />

      <div className="h-px bg-zinc-100 my-2"></div>

      {/* Title Deed Info */}
      <div className="flex items-center gap-2 mb-1">
        <FileText size={18} className="text-[#B294D6]" />
        <h3 className="text-md font-medium text-zinc-900">
          ข้อมูลเจ้าของตามเอกสารสิทธิ์
        </h3>
      </div>

      <FormInput
        label="ชื่อเจ้าของตามเอกสารสิทธิ์"
        required
        icon={User}
        name="titleDeedOwner"
        value={formData.titleDeedOwner}
        onChange={handleInputChange}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="เลขที่ห้อง"
          required
          icon={Home}
          name="roomNo"
          value={formData.roomNo}
          onChange={handleInputChange}
        />
        <FormInput
          label="บ้านเลขที่"
          required
          icon={Home}
          name="houseNo"
          value={formData.houseNo}
          onChange={handleInputChange}
        />
      </div>

      {/* Agent Specific Fields */}
      {isAgent && (
        <>
          <div className="h-px bg-zinc-100 my-2"></div>
          <FormInput
            label="เบอร์ติดต่อเจ้าของทรัพย์"
            required
            icon={Phone}
            name="ownerPhone"
            value={formData.ownerPhone}
            onChange={handleInputChange}
          />
          <FormInput
            label="วันสิ้นสุดสัญญาตัวแทน"
            required
            icon={Calendar}
            type="date"
            name="contractEndDate"
            value={formData.contractEndDate}
            onChange={handleInputChange}
          />
        </>
      )}

      {/* Upload */}
      <div className="space-y-2 mt-2">
        <label className="text-xs font-medium text-zinc-700 flex items-center gap-1">
          อัปโหลดเอกสาร <span className="text-red-500">*</span>
        </label>

        {/* Hidden file input */}
        <input
          ref={docInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          className="hidden"
          onChange={(e) => {
            addDocuments(e.target.files);
            e.target.value = null;
          }}
        />

        {/* Drop Zone */}
        <div
          onClick={() => docInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDocDrop}
          className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer group ${
            isDragOver
              ? "border-[#B294D6] bg-[#B294D6]/5 scale-[1.01]"
              : "border-zinc-200 bg-zinc-50/30 hover:bg-zinc-50 hover:border-[#B294D6]/50"
          }`}
        >
          <div
            className={`w-14 h-14 bg-white shadow-sm border rounded-full flex items-center justify-center mb-3 transition-all ${isDragOver ? "border-[#B294D6]/40 scale-110" : "border-zinc-100 group-hover:scale-110 group-hover:border-[#B294D6]/30"}`}
          >
            <Upload
              size={24}
              className={`transition-colors ${isDragOver ? "text-[#B294D6]" : "text-zinc-400 group-hover:text-[#B294D6]"}`}
            />
          </div>
          <p
            className={`text-sm font-medium transition-colors ${isDragOver ? "text-[#B294D6]" : "text-zinc-700 group-hover:text-[#B294D6]"}`}
          >
            คลิกเพื่ออัปโหลด หรือลากไฟล์มาวาง
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            รองรับ PDF, JPG, PNG (ไม่เกิน 5MB)
          </p>
        </div>

        {/* File List */}
        {documents.length > 0 && (
          <div className="flex flex-col gap-2 mt-1">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-3 p-3 bg-zinc-50 border border-zinc-100 rounded-xl group/item"
              >
                <div className="w-8 h-8 rounded-lg bg-[#B294D6]/10 flex items-center justify-center flex-shrink-0">
                  <FileText size={16} className="text-[#B294D6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-zinc-700 truncate">
                    {doc.name}
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    {formatBytes(doc.size)}
                  </p>
                </div>
                <button
                  onClick={() =>
                    setDocuments((prev) => prev.filter((d) => d.id !== doc.id))
                  }
                  className="w-6 h-6 rounded-full text-zinc-300 hover:text-red-400 hover:bg-red-50 flex items-center justify-center transition-all opacity-0 group-hover/item:opacity-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-4 pt-6">
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1 py-4 bg-[#B294D6] text-white rounded-xl font-medium hover:bg-[#9a7bc0] hover:shadow-lg hover:shadow-[#B294D6]/30 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              กำลังบันทึก...
            </>
          ) : (
            "บันทึกแล้วลงขาย"
          )}
        </button>
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex-1 py-4 bg-zinc-100 text-zinc-600 rounded-xl font-medium hover:bg-zinc-200 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ย้อนกลับ
        </button>
      </div>
    </div>
  );
};

const PreviewSection = ({
  formData,
  mediaTab,
  images,
  video,
  activeImageIndex,
  setActiveImageIndex,
  onAddImage,
  onRemoveImage,
  onAddVideo,
  onRemoveVideo,
  onLocationChange,
}) => {
  const formatPrice = (price) => {
    return price ? Number(price).toLocaleString() : "0";
  };

  const activeImage = images[activeImageIndex] || null;

  return (
    <div className="flex flex-col gap-6">
      {/* ── Media Section ── */}
      {mediaTab === "image" ? (
        <div className="flex flex-col gap-3">
          {/* Main Image Viewer */}
          {activeImage ? (
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative group border border-zinc-100">
              <img
                src={activeImage.url}
                alt="preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => onRemoveImage(activeImage.id)}
                className="absolute top-2 right-2 w-8 h-8 bg-zinc-900/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-900"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
              <div className="absolute bottom-2 right-2 bg-zinc-900/50 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                {activeImageIndex + 1} / {images.length}
              </div>
            </div>
          ) : (
            <div
              onClick={onAddImage}
              className="aspect-[4/3] bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-zinc-400 cursor-pointer hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5 transition-all"
            >
              <ImageIcon size={48} strokeWidth={1} className="mb-1" />
              <span className="text-xs font-medium uppercase tracking-wider">
                Upload Photos
              </span>
            </div>
          )}

          {/* Thumbnails Row */}
          {images.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <div
                  key={img.id}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    idx === activeImageIndex
                      ? "border-[#B294D6] shadow-md shadow-[#B294D6]/20"
                      : "border-transparent hover:border-zinc-300"
                  }`}
                >
                  <img
                    src={img.url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* Add more thumbnail slot */}
              <div
                onClick={onAddImage}
                className="flex-shrink-0 w-16 h-16 rounded-xl border-2 border-dashed border-zinc-200 flex items-center justify-center cursor-pointer hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5 transition-all text-zinc-400"
              >
                <Plus size={20} />
              </div>
            </div>
          )}

          {/* Add Image Button */}
          <button
            onClick={onAddImage}
            className="w-full py-3 text-[#B294D6] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#B294D6]/5 rounded-xl transition-colors border border-[#B294D6]/20 hover:border-[#B294D6]/40"
          >
            <Plus size={16} /> เพิ่มรูปภาพ
          </button>
        </div>
      ) : (
        /* ── Video Tab ── */
        <div className="flex flex-col gap-3">
          {video ? (
            <div className="rounded-2xl overflow-hidden relative group border border-zinc-100">
              <video
                src={video.url}
                controls
                className="w-full aspect-video bg-zinc-900"
              />
              <button
                onClick={onRemoveVideo}
                className="absolute top-2 right-2 w-8 h-8 bg-zinc-900/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-900"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <div
              onClick={onAddVideo}
              className="aspect-video bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-zinc-400 cursor-pointer hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5 transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-1"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect width="15" height="14" x="1" y="5" rx="2" ry="2" />
              </svg>
              <span className="text-xs font-medium uppercase tracking-wider">
                Upload Video
              </span>
              <span className="text-[10px] text-zinc-300">
                MP4, MOV, AVI (ไม่เกิน 100MB)
              </span>
            </div>
          )}

          <button
            onClick={video ? onRemoveVideo : onAddVideo}
            className={`w-full py-3 text-sm font-medium flex items-center justify-center gap-2 rounded-xl transition-colors border ${
              video
                ? "text-red-400 border-red-100 hover:bg-red-50"
                : "text-[#B294D6] border-[#B294D6]/20 hover:bg-[#B294D6]/5 hover:border-[#B294D6]/40"
            }`}
          >
            {video ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                ลบวิดีโอ
              </>
            ) : (
              <>
                <Plus size={16} /> เพิ่มวิดีโอ
              </>
            )}
          </button>
        </div>
      )}

      {/* ── Listing Info (shown in both tabs) ── */}
      <div>
        <div className="flex flex-wrap items-start gap-3 mb-3">
          <span
            className={`px-3 py-1 text-white text-[10px] font-medium uppercase tracking-wider rounded-md flex items-center gap-1.5 shadow-sm ${formData.listingType.includes("ขาย") ? "bg-zinc-900" : "bg-[#B294D6]"}`}
          >
            <Tag size={12} /> {formData.listingType}
          </span>
          <h3 className="text-lg font-medium text-zinc-900 leading-snug flex-1">
            {formData.title || "ยังไม่ได้ระบุหัวข้อ"}
          </h3>
        </div>

        <p className="text-sm text-zinc-500 mb-5 font-medium flex items-center gap-1.5">
          <Building2 size={14} />
          {formData.project || "ยังไม่ได้ระบุชื่อโครงการ"}
        </p>

        <div className="flex flex-col gap-1 mb-6 p-4 bg-zinc-50 rounded-xl border border-zinc-100">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-medium text-zinc-400 uppercase">
              ราคาขาย
            </span>
            <span className="text-xl font-medium text-zinc-900">
              ฿ {formatPrice(formData.price)}
            </span>
          </div>
          <div className="w-full h-px bg-zinc-200 my-1"></div>
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-medium text-zinc-400 uppercase">
              ราคาเช่า
            </span>
            <span className="text-md font-medium text-zinc-700">
              ฿ {formatPrice(formData.rentPrice)}
              <span className="text-xs font-normal text-zinc-400">/เดือน</span>
            </span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-3 gap-y-6 gap-x-2 mb-8">
          {[
            {
              icon: Move,
              label: "ขนาด",
              value: formData.area ? `${formData.area} ตรม.` : "-",
            },
            { icon: Layers, label: "ชั้น", value: formData.floor || "-" },
            { icon: Bed, label: "ห้องนอน", value: formData.bedroom || "-" },
            { icon: Bath, label: "ห้องน้ำ", value: formData.bathroom || "-" },
            { icon: Car, label: "ที่จอดรถ", value: formData.parking || "-" },
            { icon: Home, label: "ประเภท", value: formData.propertyType },
          // eslint-disable-next-line no-unused-vars
        ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-1.5"
            >
              <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600">
                <Icon size={14} />
              </div>
              <div>
                <span className="block text-[10px] text-zinc-400 uppercase font-medium">
                  {label}
                </span>
                <span className="text-xs font-medium text-zinc-700">{value}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-100 pt-5">
          <h4 className="font-medium text-zinc-900 mb-3 text-sm flex items-center gap-2">
            <FileText size={16} className="text-[#B294D6]" /> รายละเอียด
          </h4>
          <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100">
            <p className="text-xs text-zinc-500 leading-relaxed line-clamp-4 font-medium">
              {formData.description || "ยังไม่มีรายละเอียด..."}
            </p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="border-t border-zinc-100 pt-5">
        <h4 className="font-medium text-zinc-900 mb-3 text-sm flex items-center gap-2">
          <MapPin size={16} className="text-[#B294D6]" /> แผนที่
        </h4>
        <GoogleMapPicker onLocationChange={onLocationChange} />
      </div>
    </div>
  );
};

const GoogleMapPicker = ({ onLocationChange }) => {
  const mapContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState("");

  const GMAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

  // Load Google Maps JS SDK once
  useEffect(() => {
    if (!GMAPS_KEY) return;
    if (window.google?.maps) {
      // already loaded — defer setState out of effect body
      const t = setTimeout(() => setIsLoaded(true), 0);
      return () => clearTimeout(t);
    }
    // Avoid duplicate script tags
    if (document.querySelector("script[data-gmaps]")) {
      const timer = setInterval(() => {
        if (window.google?.maps) {
          setIsLoaded(true);
          clearInterval(timer);
        }
      }, 100);
      return () => clearInterval(timer);
    }
    const script = document.createElement("script");
    script.setAttribute("data-gmaps", "1");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GMAPS_KEY}&libraries=places&language=th`;
    script.async = true;
    script.defer = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => setError("โหลด Google Maps ไม่สำเร็จ กรุณาตรวจสอบ API Key");
    document.head.appendChild(script);
  }, [GMAPS_KEY]);

  // Init map + marker + autocomplete after SDK loaded
  useEffect(() => {
    if (!isLoaded || !mapContainerRef.current || mapInstance.current) return;

    const defaultCenter = { lat: 13.7563, lng: 100.5018 }; // Bangkok
    const map = new window.google.maps.Map(mapContainerRef.current, {
      center: defaultCenter,
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
    });
    mapInstance.current = map;

    const marker = new window.google.maps.Marker({
      position: defaultCenter,
      map,
      draggable: true,
      animation: window.google.maps.Animation.DROP,
    });
    markerRef.current = marker;

    // Drag marker → reverse geocode → update search input + callback
    marker.addListener("dragend", () => {
      const pos = marker.getPosition();
      const lat = pos.lat();
      const lng = pos.lng();
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        const addr =
          status === "OK" && results[0] ? results[0].formatted_address : "";
        if (searchInputRef.current) searchInputRef.current.value = addr;
        onLocationChange?.(lat, lng, addr);
      });
    });

    // Places Autocomplete on search input
    if (searchInputRef.current) {
      const ac = new window.google.maps.places.Autocomplete(
        searchInputRef.current,
        {
          fields: ["geometry", "formatted_address", "name"],
          componentRestrictions: { country: "th" },
        }
      );
      ac.addListener("place_changed", () => {
        const place = ac.getPlace();
        if (!place.geometry?.location) return;
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const addr = place.formatted_address || place.name || "";
        map.panTo({ lat, lng });
        map.setZoom(16);
        marker.setPosition({ lat, lng });
        onLocationChange?.(lat, lng, addr);
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  if (!GMAPS_KEY) {
    return (
      <div className="aspect-video bg-zinc-50 flex flex-col items-center justify-center gap-2 rounded-xl border border-zinc-200">
        <MapPin size={32} strokeWidth={1.5} className="text-zinc-300" />
        <p className="text-xs font-medium text-zinc-400">
          ยังไม่ได้ตั้งค่า VITE_GOOGLE_MAPS_API_KEY
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="aspect-video bg-zinc-50 flex flex-col items-center justify-center gap-2 rounded-xl border border-zinc-200">
        <MapPin size={32} strokeWidth={1.5} className="text-zinc-300" />
        <p className="text-xs font-medium text-red-400 text-center px-4">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Search box with Places Autocomplete */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none z-10">
          <MapPin size={16} />
        </div>
        <input
          ref={searchInputRef}
          type="text"
          placeholder="ค้นหาสถานที่ เช่น ลุมพินี สุขุมวิท..."
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-zinc-200 rounded-xl outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all"
        />
      </div>

      {/* Map container */}
      <div className="relative rounded-xl overflow-hidden border border-zinc-200">
        {!isLoaded && (
          <div className="absolute inset-0 bg-zinc-50 flex items-center justify-center z-10">
            <svg
              className="animate-spin text-[#B294D6]"
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          </div>
        )}
        <div ref={mapContainerRef} className="w-full aspect-video" />
        {isLoaded && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-sm text-[10px] text-zinc-500 px-3 py-1 rounded-full shadow-sm pointer-events-none whitespace-nowrap">
            ลากหมุดเพื่อระบุตำแหน่งที่แน่นอน
          </div>
        )}
      </div>
    </div>
  );
};

export default PostProperty;
