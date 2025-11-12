import { type User, type InsertUser, type Product, type InsertProduct, type CartItem, type InsertCartItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getCartItems(): Promise<CartItem[]>;
  getCartItem(id: string): Promise<CartItem | undefined>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: string): Promise<boolean>;
  clearCart(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const seedData: InsertProduct[] = [
      {
        name: "Gold Layered Necklace",
        description: "Elevate your look with this stunning gold layered necklace. Featuring delicate chains of varying lengths, this piece adds sophisticated dimension to any outfit. Crafted from premium materials with a lustrous gold finish.",
        price: "89.99",
        category: "Jewelry",
        image: "/assets/generated_images/Product_necklace_d9ed6e1c.png",
        images: ["/assets/generated_images/Product_necklace_d9ed6e1c.png"],
        inStock: 15,
      },
      {
        name: "Leather Crossbody Bag",
        description: "Modern minimalist design meets exceptional functionality in this premium leather crossbody bag. Perfect for daily essentials with adjustable strap and multiple compartments.",
        price: "129.99",
        category: "Bags",
        image: "/assets/generated_images/Product_leather_bag_8a80573f.png",
        images: ["/assets/generated_images/Product_leather_bag_8a80573f.png"],
        inStock: 8,
      },
      {
        name: "Classic Chronograph Watch",
        description: "Timeless elegance meets precision engineering. This luxury chronograph features a black leather strap and sophisticated dial with multiple subdials for enhanced functionality.",
        price: "299.99",
        category: "Watches",
        image: "/assets/generated_images/Product_luxury_watch_cca474ea.png",
        images: ["/assets/generated_images/Product_luxury_watch_cca474ea.png"],
        inStock: 5,
      },
      {
        name: "Aviator Sunglasses",
        description: "Classic aviator style with modern materials. Gold-tone frames with premium UV-protective lenses. A timeless accessory that never goes out of style.",
        price: "159.99",
        category: "Sunglasses",
        image: "/assets/generated_images/Product_aviator_sunglasses_14c8ec40.png",
        images: ["/assets/generated_images/Product_aviator_sunglasses_14c8ec40.png"],
        inStock: 12,
      },
      {
        name: "Silver Charm Bracelet",
        description: "Delicate silver bracelet with small charms that catch the light beautifully. Perfect for layering or wearing alone as a statement piece.",
        price: "69.99",
        category: "Jewelry",
        image: "/assets/generated_images/Product_silver_bracelet_7bfd3d06.png",
        images: ["/assets/generated_images/Product_silver_bracelet_7bfd3d06.png"],
        inStock: 20,
      },
      {
        name: "Pearl Pendant Necklace",
        description: "Elegant freshwater pearl pendant on a fine gold chain. A classic piece that adds sophistication to any ensemble.",
        price: "119.99",
        category: "Jewelry",
        image: "/assets/generated_images/Product_necklace_d9ed6e1c.png",
        images: ["/assets/generated_images/Product_necklace_d9ed6e1c.png"],
        inStock: 10,
      },
      {
        name: "Designer Tote Bag",
        description: "Spacious and stylish leather tote perfect for work or weekend. Features interior pockets and premium hardware.",
        price: "189.99",
        category: "Bags",
        image: "/assets/generated_images/Product_leather_bag_8a80573f.png",
        images: ["/assets/generated_images/Product_leather_bag_8a80573f.png"],
        inStock: 6,
      },
      {
        name: "Sport Chronograph",
        description: "Rugged yet refined, this sport chronograph combines durability with luxury. Water-resistant with luminous hands.",
        price: "349.99",
        category: "Watches",
        image: "/assets/generated_images/Product_luxury_watch_cca474ea.png",
        images: ["/assets/generated_images/Product_luxury_watch_cca474ea.png"],
        inStock: 4,
      },
      {
        name: "Classic Wayfarers",
        description: "Iconic wayfarer style sunglasses with polarized lenses. Timeless design that suits every face shape.",
        price: "139.99",
        category: "Sunglasses",
        image: "/assets/generated_images/Product_aviator_sunglasses_14c8ec40.png",
        images: ["/assets/generated_images/Product_aviator_sunglasses_14c8ec40.png"],
        inStock: 15,
      },
      {
        name: "Diamond Stud Earrings",
        description: "Brilliant cut cubic zirconia studs in sterling silver settings. Sparkle and elegance for everyday wear.",
        price: "249.99",
        category: "Jewelry",
        image: "/assets/generated_images/Product_silver_bracelet_7bfd3d06.png",
        images: ["/assets/generated_images/Product_silver_bracelet_7bfd3d06.png"],
        inStock: 8,
      },
      {
        name: "Vintage Messenger Bag",
        description: "Classic messenger bag with modern functionality. Genuine leather ages beautifully with use.",
        price: "159.99",
        category: "Bags",
        image: "/assets/generated_images/Product_leather_bag_8a80573f.png",
        images: ["/assets/generated_images/Product_leather_bag_8a80573f.png"],
        inStock: 7,
      },
      {
        name: "Minimalist Watch",
        description: "Clean lines and understated elegance. This minimalist timepiece features a slim profile and refined aesthetics.",
        price: "199.99",
        category: "Watches",
        image: "/assets/generated_images/Product_luxury_watch_cca474ea.png",
        images: ["/assets/generated_images/Product_luxury_watch_cca474ea.png"],
        inStock: 9,
      },
    ];

    seedData.forEach(product => {
      this.createProduct(product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      images: insertProduct.images || [],
      inStock: insertProduct.inStock || 0,
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(): Promise<CartItem[]> {
    return Array.from(this.cartItems.values());
  }

  async getCartItem(id: string): Promise<CartItem | undefined> {
    return this.cartItems.get(id);
  }

  async addCartItem(insertItem: InsertCartItem): Promise<CartItem> {
    const existing = Array.from(this.cartItems.values()).find(
      (item) => item.productId === insertItem.productId
    );

    if (existing) {
      return this.updateCartItemQuantity(existing.id, existing.quantity + (insertItem.quantity || 1)) as Promise<CartItem>;
    }

    const id = randomUUID();
    const cartItem: CartItem = {
      ...insertItem,
      id,
      quantity: insertItem.quantity || 1,
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    const updated = { ...item, quantity };
    this.cartItems.set(id, updated);
    return updated;
  }

  async removeCartItem(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cartItems.clear();
  }
}

export const storage = new MemStorage();
