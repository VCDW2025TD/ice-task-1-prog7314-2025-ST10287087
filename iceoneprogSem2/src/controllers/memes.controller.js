import Meme from "../models/Meme.js";

// Add a new meme
export const addMeme = async (req, res, next) => {
  try {
    const { userId, title, imageUrl, caption = "", tags = [], source = "" } = req.body;

    if (!userId || !title || !imageUrl) {
      return res.status(400).json({
        error: "userId, title, and imageUrl are required fields",
      });
    }

    const newMeme = await Meme.create({ userId, title, imageUrl, caption, tags, source });
    return res.status(201).json(newMeme);
  } catch (error) {
    next(error);
  }
};

// Fetch all memes with filters + pagination
export const listMemes = async (req, res, next) => {
  try {
    const { userId, tag, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (userId) filter.userId = userId;
    if (tag) filter.tags = { $in: [tag] };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { caption: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    const currentPage = Math.max(parseInt(page) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit) || 20, 1), 100);

    const [results, count] = await Promise.all([
      Meme.find(filter)
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * pageSize)
        .limit(pageSize),
      Meme.countDocuments(filter),
    ]);

    res.json({
      results,
      count,
      currentPage,
      totalPages: Math.ceil(count / pageSize),
    });
  } catch (error) {
    next(error);
  }
};

// Get a single meme by ID
export const fetchMemeById = async (req, res, next) => {
  try {
    const meme = await Meme.findById(req.params.id);
    if (!meme) {
      return res.status(404).json({ error: "Meme not found" });
    }
    res.json(meme);
  } catch (error) {
    next(error);
  }
};
