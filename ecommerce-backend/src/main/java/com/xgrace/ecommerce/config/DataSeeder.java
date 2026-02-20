package com.xgrace.ecommerce.config;

import com.xgrace.ecommerce.entity.Category;
import com.xgrace.ecommerce.entity.Product;
import com.xgrace.ecommerce.entity.ProductImage;
import com.xgrace.ecommerce.repository.CategoryRepository;
import com.xgrace.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Seeds the database with sample categories and products on first startup.
 * Only inserts data when the products table is empty — safe to restart multiple
 * times.
 */
@Component
public class DataSeeder implements CommandLineRunner {

        private final CategoryRepository categoryRepository;
        private final ProductRepository productRepository;

        public DataSeeder(CategoryRepository categoryRepository, ProductRepository productRepository) {
                this.categoryRepository = categoryRepository;
                this.productRepository = productRepository;
        }

        @Override
        @Transactional
        public void run(String... args) {
                if (productRepository.count() > 0) {
                        System.out.println("✅ Database already seeded. Skipping.");
                        return;
                }

                System.out.println("🌱 Seeding database with sample data...");

                // ====== CATEGORIES ======
                Category electronics = createCategory("Electronics", null);
                Category headphones = createCategory("Headphones", electronics);
                Category earbuds = createCategory("Earbuds", electronics);
                Category speakers = createCategory("Speakers", electronics);
                Category accessories = createCategory("Accessories", electronics);

                // ====== HEADPHONES ======
                createProduct("Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
                                "Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 4 beamforming microphones. Up to 30 hours battery life with quick charge (3 min charge = 3 hours playback). Ultra-comfortable lightweight design at 250g. Multipoint connection for simultaneous connection to 2 devices. Speaks-to-Chat auto-pause feature. Touch sensor controls on the ear cup.",
                                new BigDecimal("22990"), 45, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/61vJtKbE+GL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/51aXvjzcukL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61o7vWR-BvL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61Bv2VgMOoL._SL1500_.jpg"));

                createProduct("Sony WH-1000XM4 Wireless Premium Noise Cancelling Overhead Headphones",
                                "Industry leading noise cancellation technology. Dual Noise Sensor technology with HD Noise Cancelling Processor QN1. Next-level music with Edge-AI co-developed with Sony Music Studios Tokyo. Up to 30 hours battery life. Touch Sensor controls to pause/play/skip tracks, control volume, activate voice assistant. Speak-to-Chat automatically reduces volume during conversations.",
                                new BigDecimal("19990"), 30, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/71o8Q5XJS5L._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/51aXvjzcukL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61o7vWR-BvL._SL1500_.jpg"));

                createProduct("boAt Rockerz 450 Bluetooth On Ear Headphones with Mic",
                                "40mm powerful drivers for immersive audio experience. Up to 15 hours of uninterrupted playtime. Padded ear cushions for comfortable all-day wear. Integrated controls for easy volume and track management. Dual connectivity modes — Bluetooth 4.2 and AUX. Lightweight design at 180g. Voice assistant support for hands-free calling.",
                                new BigDecimal("1299"), 120, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51KXGS791AL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/51LqsmuInXL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61EgIUZYUvL._SL1500_.jpg"));

                createProduct("JBL Tune 770NC Wireless Over Ear ANC Headphones",
                                "JBL Pure Bass Sound for a rich audio experience. Active Noise Cancelling to block external noise. Up to 44 hours of battery life (ANC on). Lightweight and foldable design for easy portability. Comfortable fit with padded headband and ear cushions. Hands-free calls with built-in mic. Multi-point connection for two devices at once. JBL Headphones App for personalized sound.",
                                new BigDecimal("4999"), 55, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51Iq0phFEeL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/51v1LOe1r9L._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61bzddDKOyL._SL1500_.jpg"));

                createProduct("Noise Three Wireless On Ear Headphones with 72 Hour Playtime",
                                "72 hours of playtime on a single charge. 40mm dynamic drivers for premium bass. Insta Charge — 10 minutes charge = 20 hours playback. Bluetooth 5.3 for stable connectivity. Lightweight 180g design for all-day comfort. Dual device pairing. Foldable design for portability. Built-in mic for crystal clear calls.",
                                new BigDecimal("1499"), 85, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51UMfHCT3GL._SL1200_.jpg",
                                                "https://m.media-amazon.com/images/I/51FjqpkmEpL._SL1200_.jpg",
                                                "https://m.media-amazon.com/images/I/51EuAgFKd0L._SL1200_.jpg"));

                createProduct("Sennheiser HD 450BT Wireless Over Ear Noise Cancelling Headphones",
                                "Active Noise Cancellation for immersive sound. Bluetooth 5.0 with AAC and aptX Low Latency. 30 hours battery life. Built-in equalizer with Sennheiser Smart Control App. Virtual Assistant button — Siri, Google, Alexa. Foldable design for portability. USB-C charging. Premium build quality with comfortable earpads.",
                                new BigDecimal("9990"), 25, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/41epklpGK0L._SL1000_.jpg",
                                                "https://m.media-amazon.com/images/I/41Xb4nLLRvL._SL1000_.jpg"));

                createProduct("Marshall Major IV On-Ear Bluetooth Headphone",
                                "Iconic Marshall design with modern tech. 80+ hours of wireless playtime on a single charge. Custom-tuned 40mm dynamic drivers for signature Marshall sound. Wireless charging compatible. Multi-directional control knob for volume, music, and calls. Bluetooth 5.0 for seamless connection. Foldable design with detachable 3.5mm cord. Iconic vinyl-textured headband.",
                                new BigDecimal("10999"), 18, headphones,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51r-pHVV2EL._SL1200_.jpg",
                                                "https://m.media-amazon.com/images/I/41rr3uynVNL._SL1200_.jpg",
                                                "https://m.media-amazon.com/images/I/41OE1eERVVL._SL1200_.jpg"));

                // ====== EARBUDS ======
                createProduct("Samsung Galaxy Buds2 Pro True Wireless Earbuds",
                                "24bit Hi-Fi 360 Audio for immersive sound. Intelligent Active Noise Cancellation. Auto Switch seamlessly switches between Galaxy devices. 360 Audio with head tracking for theater-like sound. IPX7 water resistance rating. Comfortable ergonomic fit. Enhanced voice pickup for crystal clear calls. Up to 29 hours total playback with case.",
                                new BigDecimal("11999"), 40, earbuds,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51sXvXNej9L._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/719Ct+PjDML._SL1500_.jpg"));

                createProduct("OnePlus Nord Buds 2r True Wireless Earbuds",
                                "12.4mm titanium dynamic drivers for deep bass. Up to 38 hours total playback. AI noise cancellation for clear calls. IP55 water and dust resistance. Google Fast Pair support. Ultra-low 94ms latency gaming mode. Bluetooth 5.3 connectivity. Lightweight 4.8g per earbud for comfortable wear.",
                                new BigDecimal("1999"), 95, earbuds,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51L2GVR-ChL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61dBbvO5qJL._SL1500_.jpg"));

                createProduct("boAt Airdopes 141 TWS Earbuds with 42H Playtime",
                                "8mm drivers for BEAST Mode audio. ASAP Charge — 5 min = 60 min playtime. ENx Tech for clear calls in noisy environments. IWP (Instaswake Pairing) for seamless connection. IPX4 water resistance for workouts. Bluetooth v5.3 for stable connectivity. Up to 42 hours total playtime with case. Lightweight design for all-day comfort.",
                                new BigDecimal("899"), 200, earbuds,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51HZhkwBfML._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/41FLTCfKIkL._SL1500_.jpg"));

                createProduct("Apple AirPods Pro 2nd Generation with USB-C",
                                "Active Noise Cancellation up to 2x more than previous generation. Adaptive Transparency mode. Personalized Spatial Audio with dynamic head tracking. Advanced Conversation Awareness. MagSafe charging case with speaker and lanyard loop. Up to 6 hours listening time / 30 hours with case. IP54 dust, sweat, water resistant. USB-C charging with Apple Watch charger support.",
                                new BigDecimal("24900"), 35, earbuds,
                                List.of(
                                                "https://m.media-amazon.com/images/I/61SUj2aKoEL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71zny7BTRlL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71bhWgQK-cL._SL1500_.jpg"));

                createProduct("Noise Buds VS104 Max TWS Earbuds with 45H Playtime",
                                "Quad Mic with ENC for crystal clear calls. 13mm driver for deep bass and rich audio. 45 hours of total playtime with the charging case. Instacharge — 10 min = 120 min playback. IPX5 water resistance for sweat and rain. Bluetooth 5.3 for stable connectivity. Touch controls for music and calls. Ultra-lightweight ergonomic design.",
                                new BigDecimal("1099"), 150, earbuds,
                                List.of(
                                                "https://m.media-amazon.com/images/I/5195UoHsFuL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/51+5a5oiCUL._SL1500_.jpg"));

                // ====== SPEAKERS ======
                createProduct("JBL Charge 5 Portable Bluetooth Speaker",
                                "JBL Pro Sound with an optimized long excursion driver and dual JBL bass radiators. Built-in power bank lets you charge your devices on the go. IP67 waterproof and dustproof for outdoor adventures. 20 hours of playtime on a single charge. JBL PartyBoost connects multiple JBL speakers together. USB-C charging. Bold, durable design with premium materials.",
                                new BigDecimal("14999"), 28, speakers,
                                List.of(
                                                "https://m.media-amazon.com/images/I/71VBHhUYKQL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71fC3LK57KL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71FDOLQFjGL._SL1500_.jpg"));

                createProduct("Sony SRS-XB100 Wireless Bluetooth Portable Speaker",
                                "Extra Bass for deep punchy sound. IP67 water and dust resistant — fully submersible. 16 hours battery life. Ultra-portable compact design with strap. Built-in mic for hands-free calling. Eco-friendly packaging and recycled materials. Stereo pair two speakers for immersive sound. USB-C charging.",
                                new BigDecimal("3990"), 60, speakers,
                                List.of(
                                                "https://m.media-amazon.com/images/I/71g7-j6MhIL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71C+Vop-fjL._SL1500_.jpg"));

                createProduct("boAt Stone 352 Bluetooth Speaker with 12W RMS Stereo Sound",
                                "12W RMS stereo sound with dual passive radiators. IPX5 splash and water resistant. Up to 12 hours of playtime. RGB LED lights for party vibes. TWS technology to connect two speakers together. Bluetooth v5.3 for lag-free connectivity. Built-in mic for calls. Multiple connectivity — Bluetooth, AUX, USB, SD card.",
                                new BigDecimal("1599"), 100, speakers,
                                List.of(
                                                "https://m.media-amazon.com/images/I/71o9UVmVdIL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71W-H5sNqZL._SL1500_.jpg"));

                createProduct("Marshall Emberton II Portable Bluetooth Speaker",
                                "Signature Marshall sound tuned by engineers. True Stereophonic — multi-directional sound. IP67 dust and waterproof. 30+ hours of portable playtime. Bluetooth 5.1 with stack mode for pairing multiple speakers. Quick charge — 20 min = 4 hours playtime. Iconic Marshall guitar amp inspired design. USB-C charging.",
                                new BigDecimal("14999"), 15, speakers,
                                List.of(
                                                "https://m.media-amazon.com/images/I/71DQhQTN2ML._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71FQPID3yiL._SL1500_.jpg"));

                // ====== ACCESSORIES ======
                createProduct("boAt Bassheads 100 in-Ear Wired Headphones with Mic",
                                "10mm dynamic drivers for HD immersive audio experience. Super Extra Bass for deep, punchy lows. Built-in mic for hands-free calling. Tangle-free durable cable with L-shaped 3.5mm jack. Comfortable in-ear design with multiple ear tip sizes. Hawk-inspired design with premium finish. Lightweight at just 14g. Compatible with all 3.5mm devices.",
                                new BigDecimal("399"), 250, accessories,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51UMzN1yg7L._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/514KWVz8nIL._SL1500_.jpg"));

                createProduct("Portronics Harmonics Klip 4 Bluetooth Neckband Earphones",
                                "Smart magnetic earbuds for auto on/off. 30 hours of playback time. ENC (Environmental Noise Cancellation) for clear calls. 14.2mm drivers for immersive sound. Fast charging — 10 min = 12 hours playback. IPX5 water and sweat resistant. Bluetooth 5.3. Multi-functional button for music and calls. Low latency gaming mode.",
                                new BigDecimal("699"), 80, accessories,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51o8ixfn-rL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61CqxrMd-wL._SL1500_.jpg"));

                createProduct("Ambrane Unbound Headphone Stand with USB Hub",
                                "Premium aluminum alloy build for durability. Holds all standard and gaming headset sizes. Built-in USB-A 3.0 hub with 2 ports. Anti-slip silicone pad on top to protect headphones. Cable management system. Weighted base prevents tipping. Universal compatibility with all headphones. Sleek minimal design for desk organization.",
                                new BigDecimal("1499"), 40, accessories,
                                List.of(
                                                "https://m.media-amazon.com/images/I/61tV2GD-naL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/71p3uL2dXNL._SL1500_.jpg"));

                createProduct("Replacement Ear Pads Cushions for Sony WH-1000XM4/XM5",
                                "Premium protein leather ear pads — softer than original. Memory foam for comfort during long listening sessions. Easy snap-on installation — no tools required. Enhanced noise isolation with thicker padding. Moisture-resistant and easy to clean. Compatible with Sony WH-1000XM4 and WH-1000XM5. Package includes 2 ear pads (1 pair). Durable stitching for long-lasting use.",
                                new BigDecimal("599"), 65, accessories,
                                List.of(
                                                "https://m.media-amazon.com/images/I/51yUeMlBwTL._SL1500_.jpg",
                                                "https://m.media-amazon.com/images/I/61v1OgU8BIL._SL1500_.jpg"));

                System.out.println("✅ Database seeded with " + productRepository.count() + " products!");
        }

        private Category createCategory(String name, Category parent) {
                if (categoryRepository.existsByCategoryName(name)) {
                        // Return existing category
                        return categoryRepository.findAll().stream()
                                        .filter(c -> c.getCategoryName().equals(name))
                                        .findFirst()
                                        .orElseThrow();
                }
                Category cat = Category.builder()
                                .categoryName(name)
                                .parentCategory(parent)
                                .build();
                @SuppressWarnings("null")
                Category saved = categoryRepository.save(cat);
                return saved;
        }

        private void createProduct(String name, String description, BigDecimal price, int stock,
                        Category category, List<String> imageUrls) {
                Product product = Product.builder()
                                .name(name)
                                .description(description)
                                .price(price)
                                .stock(stock)
                                .isActive(true)
                                .category(category)
                                .images(new ArrayList<>())
                                .build();

                // Add images
                for (int i = 0; i < imageUrls.size(); i++) {
                        ProductImage image = ProductImage.builder()
                                        .imageUrl(imageUrls.get(i))
                                        .isPrimary(i == 0) // First image is primary
                                        .product(product)
                                        .build();
                        product.getImages().add(image);
                }

                @SuppressWarnings("null")
                Product ignored = productRepository.save(product);
        }
}
