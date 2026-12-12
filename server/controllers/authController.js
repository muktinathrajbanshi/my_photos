export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to register" });
  }
};

export const login = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to login" });
  }
};

export const getMe = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch user" });
  }
};
