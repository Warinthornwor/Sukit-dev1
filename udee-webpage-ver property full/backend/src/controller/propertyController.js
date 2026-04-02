import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import prisma from "../config/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROPERTY_TYPES = ["HOUSE", "CONDO", "APARTMENT", "TOWNHOUSE", "LAND", "COMMERCIAL"];
const PROPERTY_STATUSES = ["AVAILABLE", "SOLD", "RENTED", "PENDING"];

const toNumberOrNull = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
};

const toIntegerOrNull = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

const toBooleanOrNull = (value) => {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    if (value.toLowerCase() === "true") return true;
    if (value.toLowerCase() === "false") return false;
  }
  return null;
};

const extractViewerId = (req) => {
  const value = req.headers["x-user-id"];
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

const parseImages = (images) => {
  if (!images) return [];
  if (Array.isArray(images)) return images;
  if (typeof images !== "string") return [];
  try {
    const parsed = JSON.parse(images);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const deleteImageFiles = (images) => {
  for (const imagePath of images) {
    const relativePath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    const fullPath = path.join(__dirname, "..", "..", relativePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
};

const toResponseProperty = (property) => {
  const base = {
    ...property,
    price: Number(property.price),
    images: parseImages(property.images),
  };

  if (property._count) {
    base.favoritesCount = property._count.favorites ?? 0;
    base.inquiriesCount = property._count.inquiries ?? 0;
    base.reviewsCount = property._count.reviews ?? 0;
  }

  return base;
};

const buildPropertyData = ({ body, ownerId, images, isCreate }) => {
  const data = {};

  if (isCreate || body.title !== undefined) data.title = body.title;
  if (isCreate || body.description !== undefined) data.description = body.description;

  if (isCreate || body.price !== undefined) {
    const price = toNumberOrNull(body.price);
    if (price === null) {
      throw new Error("INVALID_PRICE");
    }
    data.price = price;
  }

  if (isCreate || body.type !== undefined) {
    const type = String(body.type || "").toUpperCase();
    if (!PROPERTY_TYPES.includes(type)) {
      throw new Error("INVALID_TYPE");
    }
    data.type = type;
  }

  if (body.status !== undefined) {
    const status = String(body.status || "").toUpperCase();
    if (!PROPERTY_STATUSES.includes(status)) {
      throw new Error("INVALID_STATUS");
    }
    data.status = status;
  }

  if (isCreate || body.address !== undefined) data.address = body.address;
  if (isCreate || body.city !== undefined) data.city = body.city;
  if (isCreate || body.province !== undefined) data.province = body.province;

  if (body.bedrooms !== undefined) data.bedrooms = toIntegerOrNull(body.bedrooms);
  if (body.bathrooms !== undefined) data.bathrooms = toIntegerOrNull(body.bathrooms);
  if (body.area !== undefined) data.area = toNumberOrNull(body.area);
  if (body.latitude !== undefined) data.latitude = toNumberOrNull(body.latitude);
  if (body.longitude !== undefined) data.longitude = toNumberOrNull(body.longitude);

  const featured = toBooleanOrNull(body.featured);
  if (featured !== null) data.featured = featured;

  if (images) {
    data.images = JSON.stringify(images);
  }

  if (isCreate) {
    data.ownerId = ownerId;
    if (!data.status) {
      data.status = "PENDING";
    }
  }

  return data;
};

export const createProperty = async (req, res) => {
  try {
    const uploadedImages = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const data = buildPropertyData({
      body: req.body,
      ownerId: req.user.id,
      images: uploadedImages,
      isCreate: true,
    });

    const created = await prisma.property.create({
      data,
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        _count: {
          select: { favorites: true, inquiries: true, reviews: true },
        },
      },
    });

    res.status(201).json(toResponseProperty(created));
  } catch (error) {
    if (error.message === "INVALID_TYPE") {
      return res.status(400).json({ error: "Invalid property type" });
    }
    if (error.message === "INVALID_STATUS") {
      return res.status(400).json({ error: "Invalid property status" });
    }
    if (error.message === "INVALID_PRICE") {
      return res.status(400).json({ error: "Price must be a valid number" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const existing = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!existing) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isOwner = existing.ownerId === req.user.id;
    const isAdmin = req.user.role === "ADMIN";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const currentImages = parseImages(existing.images);
    let removeImages = [];
    if (req.body.removeImages) {
      removeImages = parseImages(req.body.removeImages);
    }

    const replaceImages = String(req.body.replaceImages || "").toLowerCase() === "true";
    const baseImages = replaceImages
      ? []
      : currentImages.filter((img) => !removeImages.includes(img));

    const uploadedImages = req.files?.map((file) => `/uploads/${file.filename}`) || [];
    const mergedImages = [...baseImages, ...uploadedImages];

    const data = buildPropertyData({
      body: req.body,
      images: mergedImages,
      isCreate: false,
    });

    const updated = await prisma.property.update({
      where: { id: propertyId },
      data,
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        _count: {
          select: { favorites: true, inquiries: true, reviews: true },
        },
      },
    });

    if (removeImages.length > 0 || replaceImages) {
      const toDelete = replaceImages ? currentImages : removeImages;
      deleteImageFiles(toDelete);
    }

    res.json(toResponseProperty(updated));
  } catch (error) {
    if (error.message === "INVALID_TYPE") {
      return res.status(400).json({ error: "Invalid property type" });
    }
    if (error.message === "INVALID_STATUS") {
      return res.status(400).json({ error: "Invalid property status" });
    }
    if (error.message === "INVALID_PRICE") {
      return res.status(400).json({ error: "Price must be a valid number" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const existing = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!existing) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isOwner = existing.ownerId === req.user.id;
    const isAdmin = req.user.role === "ADMIN";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await prisma.$transaction([
      prisma.favorite.deleteMany({ where: { propertyId } }),
      prisma.inquiry.deleteMany({ where: { propertyId } }),
      prisma.review.deleteMany({ where: { propertyId } }),
      prisma.property.delete({ where: { id: propertyId } }),
    ]);

    deleteImageFiles(parseImages(existing.images));
    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const {
      search,
      type,
      status,
      city,
      province,
      featured,
      ownerId,
      minPrice,
      maxPrice,
      sort = "latest",
      page = "1",
      limit = "12",
      excludeId,
    } = req.query;

    const safePage = Math.max(Number.parseInt(page, 10) || 1, 1);
    const safeLimit = Math.min(Math.max(Number.parseInt(limit, 10) || 12, 1), 50);

    const where = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { address: { contains: search, mode: "insensitive" } },
        { city: { contains: search, mode: "insensitive" } },
        { province: { contains: search, mode: "insensitive" } },
      ];
    }

    if (type) {
      const upperType = String(type).toUpperCase();
      if (!PROPERTY_TYPES.includes(upperType)) {
        return res.status(400).json({ error: "Invalid property type" });
      }
      where.type = upperType;
    }

    if (status) {
      const upperStatus = String(status).toUpperCase();
      if (!PROPERTY_STATUSES.includes(upperStatus)) {
        return res.status(400).json({ error: "Invalid property status" });
      }
      where.status = upperStatus;
    }

    if (city) where.city = { contains: city, mode: "insensitive" };
    if (province) where.province = { contains: province, mode: "insensitive" };

    const featuredBool = toBooleanOrNull(featured);
    if (featuredBool !== null) where.featured = featuredBool;

    const ownerIdNum = toIntegerOrNull(ownerId);
    if (ownerIdNum !== null) where.ownerId = ownerIdNum;

    const excludeIdNum = toIntegerOrNull(excludeId);
    if (excludeIdNum !== null) {
      where.id = { not: excludeIdNum };
    }

    const minPriceNum = toNumberOrNull(minPrice);
    const maxPriceNum = toNumberOrNull(maxPrice);
    if (minPriceNum !== null || maxPriceNum !== null) {
      where.price = {};
      if (minPriceNum !== null) where.price.gte = minPriceNum;
      if (maxPriceNum !== null) where.price.lte = maxPriceNum;
    }

    const orderByMap = {
      latest: [{ createdAt: "desc" }],
      oldest: [{ createdAt: "asc" }],
      priceAsc: [{ price: "asc" }],
      priceDesc: [{ price: "desc" }],
      mostViewed: [{ views: "desc" }],
      featured: [{ featured: "desc" }, { createdAt: "desc" }],
    };

    const orderBy = orderByMap[sort] || orderByMap.latest;

    const [total, properties] = await Promise.all([
      prisma.property.count({ where }),
      prisma.property.findMany({
        where,
        include: {
          owner: {
            select: { id: true, name: true, avatar: true, phone: true },
          },
          _count: {
            select: { favorites: true, inquiries: true, reviews: true },
          },
        },
        orderBy,
        skip: (safePage - 1) * safeLimit,
        take: safeLimit,
      }),
    ]);

    res.json({
      items: properties.map(toResponseProperty),
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.ceil(total / safeLimit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId },
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        _count: {
          select: { favorites: true, inquiries: true, reviews: true },
        },
      },
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const viewerId = extractViewerId(req);
    let views = property.views;
    if (viewerId !== property.ownerId) {
      const updated = await prisma.property.update({
        where: { id: propertyId },
        data: { views: { increment: 1 } },
        select: { views: true },
      });
      views = updated.views;
    }

    let isFavorited = false;
    if (viewerId) {
      const favorite = await prisma.favorite.findUnique({
        where: {
          userId_propertyId: {
            userId: viewerId,
            propertyId,
          },
        },
      });
      isFavorited = Boolean(favorite);
    }

    res.json({
      ...toResponseProperty({ ...property, views }),
      isFavorited,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const toggleFavorite = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const exists = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!exists) {
      return res.status(404).json({ error: "Property not found" });
    }

    const uniqueWhere = {
      userId_propertyId: {
        userId: req.user.id,
        propertyId,
      },
    };

    const existing = await prisma.favorite.findUnique({ where: uniqueWhere });
    let liked;
    if (existing) {
      await prisma.favorite.delete({ where: uniqueWhere });
      liked = false;
    } else {
      await prisma.favorite.create({
        data: {
          userId: req.user.id,
          propertyId,
        },
      });
      liked = true;
    }

    const favoritesCount = await prisma.favorite.count({ where: { propertyId } });
    res.json({ liked, favoritesCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createInquiry = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const message = String(req.body.message || "").trim();
    if (!message) {
      return res.status(400).json({ error: "Inquiry message is required" });
    }

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        message,
        userId: req.user.id,
        propertyId,
      },
    });

    res.status(201).json(inquiry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const updatePropertyStatus = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const status = String(req.body.status || "").toUpperCase();
    if (!PROPERTY_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${PROPERTY_STATUSES.join(", ")}` });
    }

    const existing = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!existing) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isOwner = existing.ownerId === req.user.id;
    const isAdmin = req.user.role === "ADMIN";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updated = await prisma.property.update({
      where: { id: propertyId },
      data: { status },
      select: { id: true, status: true, updatedAt: true },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSimilarProperties = async (req, res) => {
  try {
    const propertyId = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(propertyId)) {
      return res.status(400).json({ error: "Invalid property id" });
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId },
      select: { type: true, city: true },
    });
    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const similar = await prisma.property.findMany({
      where: {
        id: { not: propertyId },
        type: property.type,
        city: property.city,
        status: "AVAILABLE",
      },
      include: {
        owner: { select: { id: true, name: true, avatar: true } },
        _count: { select: { favorites: true } },
      },
      orderBy: { views: "desc" },
      take: 6,
    });

    res.json(similar.map(toResponseProperty));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPropertyStats = async (req, res) => {
  try {
    const [total, byType, byStatus] = await Promise.all([
      prisma.property.count(),
      prisma.property.groupBy({ by: ["type"], _count: { id: true } }),
      prisma.property.groupBy({ by: ["status"], _count: { id: true } }),
    ]);

    const typeStats = {};
    for (const row of byType) {
      typeStats[row.type] = row._count.id;
    }

    const statusStats = {};
    for (const row of byStatus) {
      statusStats[row.status] = row._count.id;
    }

    res.json({ total, byType: typeStats, byStatus: statusStats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
