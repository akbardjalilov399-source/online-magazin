
import mongoose from "mongoose";
import "dotenv/config";
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (text) =>
  new Promise((resolve) => rl.question(text, resolve));

const schema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  desc: { type: String, required: true },
  image: { type: String, required: true },
});

const Product = mongoose.model("product", schema);

async function main() {
  try {
    const mongoUri = process.env.MONGODB_URL;
    const mongoPassword = process.env.MONGODB_PASSWORD;

    if (!mongoUri) {
      throw new Error("MONGODB_URL topilmadi!");
    }

    // Agar URL ichida <db_password> placeholder bo'lsa,
    // alohida parol bilan almashtiramiz.
    let finalUri = mongoUri;

    if (mongoPassword && mongoUri.includes("<db_password>")) {
      finalUri = mongoUri.replace(
        "<db_password>",
        encodeURIComponent(mongoPassword)
      );
    }

    await mongoose.connect(finalUri);

    console.log("\n================================");
    console.log("   YANGI MAHSULOT QO'SHISH");
    console.log("================================\n");

    const title = (await ask("📦 Mahsulot nomi: ")).trim();
    const price = Number(await ask("💰 Mahsulot narxi: "));
    const desc = (await ask("📝 Mahsulot tavsifi: ")).trim();
    const image = (await ask("🖼 Rasm URL: ")).trim();

    if (!title) {
      throw new Error("Mahsulot nomini kiriting!");
    }

    if (!Number.isFinite(price) || price <= 0) {
      throw new Error("Narx noto'g'ri!");
    }

    if (!desc || !image) {
      throw new Error("Tavsif va rasm URL kiritilishi shart!");
    }

    const product = await Product.create({
      title,
      price,
      desc,
      image,
    });

    console.log("\n✅ MAHSULOT QO'SHILDI!");
    console.log("Nomi:", product.title);
    console.log("Narxi:", product.price, "so'm");
    console.log("ID:", product._id);

  } catch (error) {
    console.log("\n❌ XATOLIK:", error.message);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    rl.close();
  }
}

main();
