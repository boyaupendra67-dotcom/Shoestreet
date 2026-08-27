import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const imageUrls = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0zCy51HjNORSPnFbZ4kpdsv1XUPJbzJ-w6HwPYpxQbQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn7D8NDpYNtpVo4-s1koju8VNSWtZcNJA0_26ElBQ40g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiViUsunyV7ieUV8C5ijti1kyEknDv3XmsbXGzXQDovw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuFhk-_B0IkwIK6gVAoA4jwzYqJwkcl6CT2Zt8EZGOLg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Rw16S-DcZA1QZQ--mHb5sMOpsalHpNge6qb7nFFg_w&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHg0iIc0C-k0SEZ0Mr6PtzzVffADQ6PBIEJmEfdEAwwQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNuzQj2WmQ3Guc58r_D4_ildeAHNPSg9MpDa03mgfgR_Isw29WoueaMlpe&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSTktv-RWoJo-KWXEJwg5XNzRjRBM59u22zWnTu8JTzw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQhQDNoPAEZoyC836fy1gBKXINtlgVoSaT290KeD_ARw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVmGWXQlpI1GSfWnUgXxhMStTuRKajRfGym5VK0FsuBQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqJCRCgCnPfYUYExpK-XrVuFW1mD0k9W1vpZlzOHvuw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEt1UE87K5u6X3jez43mlVjrJ30GxkzrmNbwE5HIc3_A&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLmI-zz_hvbjhB9yCTB0qdQ_oPccw5zz22mZVvXqZYuA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTYAgsiZPtvGdO8obu1UT87AasZgoLefZzep522bJk2Q&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFVFVNi2HdYzhl99X-Px5rmAkaJFbwWlOWLTVYC5_Dyg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjWrXLLeGhp62Z8QLiJAMwVsIfjalcPkypkAj_yB0Uow&s=10",
  "https://m.media-amazon.com/images/I/71pl8w5xXJL._AC_UY1000_.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkAzrKNKSiAjfyFQA-4ch1uHvT_4OPXFAEEIGCoyuMMw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ-t-XB6oBoazadMx2RukPREHEEgwWimBzQKh95FEGbQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWY65bYwxHoAQk-67P1VYmDaJBVoQJbh9-DOvKI_aV2Q&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcLnyQDPWHGWNhQagdMuKLnltv3H_-RZUIEYrMrItjaw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-PZx4RxxSfwvk0fQJpwmbaGOm5kt6dZ8_89kQqNbvmA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsLBE9Bf81V4ThHQubg0dM-uWBdmgKx-YWRjwOO2VClA&s"
];

const mensImageUrls = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvxXO3kc0qBd3Eml3CixfCSs4WUrPxvNkCibfbOjV6Ew&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSxJaQ4HLpDyN10GbzJNzdDLY_QtEvRZOnrfCUg3pL3g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThzCuF9Ppq1_jLti1GjLa1qz_idnZqpOjCLz2WlHfX0A&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdK2NK7jF-hPxKzEkFQcWM8l0Rp1-SUrY1VpBUhw6faQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRziUy4yghNAjEMylmNgc1Zeyfs99VwEOTat1hmVzzKDQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrpx1ynWugUUW3IbhAuncL7itMBhyjeBWPGEP_c3mU-g&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkf_zo0jhoWbeCQsj4RLTcFWQeqSUwFE91IiPYwTNBGw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbz6alHHdqE1er3t6bcvGWXJf7PJZKJxo9bctGlSXMtg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9zqOiQk1CZEZVoJi5tuFEtKSX93SaNhlOKPLQPFkTQg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP7ddfYNGLo1FawfFNGOye5jNiTTahGpnsedPjQSq0lQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyGvHw-1pFI2ZzAbXiCtdRjBaVoL5yRdyTHVteH_7aBA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfxQu5Uc46PXVWk8vy_0GIb2neaebJ0rH1l4fpWRvDZQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk6fZ4GlyNfcob8o_Asq252GJeQhDn0wbJ3o4Tc4G1Ww&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF0a1C8M_fda5Au6AP5e2elr3Vr_hjSp8PjvLKOKXZrw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6aU0x4k6c8Dq17mmZX0piIvXXEKG_e8mjf4b9j4wH6Q&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSaUlBI2meFMIJf3RYhZjEPFt0YsD0rqOulmQrxd6nkg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwD30q14gDnaDRInXhj-qKhzHUtrLZ7us8FK-CCN6yOA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWREkoK4PkzNO_1VPKVpiv4iPSnSVqqAPUYlnMcV8h0g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS34ydx8slTuWlPj9ccYPYx9ERylVEYQQ1-uoQE7P0_Iw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYGPZRKwkl3oIVLBf3Rq_WeTMfzjdmVOF3EhbklfBmhg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNnLLZ4W6XxuKQG05dy6b_UKPT9NozJJYKm0Dto2c8Qg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR780caOEDP7Xf_HGr3R-LnrVwbN_54ipWoI0RsjGSfuA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMuhN08l7DwchwZ8ROBtpdfBirz9FM0-rUu5zg-Qe2aA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNKkaSIT3LwavqfERvLe6Bp0A65jOiEXmFOhqButqnkw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvJaZCuTnU0YF14882idPTj9PgonY58MnDuZrG4LRxmQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSehtRa9s0PlxJQsFSJ4-iDrlIf_cXs2J_jITQyny5Yxg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDSbT3v4QvCvfacRb1TBQx_2InQSALl0KJM9-lmUYRow&s=10"
];

const kidsImageUrls = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5FGbUkZFG_R9bE83locVaCq114oE3NOP_rey8we7N0g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNSwdyGmK-fIT6-IWb8YNSvHvWfGe0P_BLYRZKVWgBkQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtYk-nva01RrKrskOx2YKSkkA28k4s5gGcoPKAPDAm_A&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvLpyShPyDg58ajsLFviYX9dVwz2OQvA-PyDNL4LARAw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqGgSTIq_MKIUsHoGcxmWRnfENk55icWR3ipWXNlIcag&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyDED-VESxzvzfWhudyr0LqUbdwShBn5MKKrFImjH_pw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc9ZK9ScWZt5QKIwp6iTEHSAFh9dFaClVzwpJB_BCdTQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB6x_MAym3-DqHFuALu543H65YFtZAMc2JuVZUulSFeQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0racO_Hhv_Dt4-kJwVN2vUmdlKaHDydK49xNHNCS56Q&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPPx55VGXgvdPHnYqQmcaclIkFXp4zIyoXg_KgL_jMwg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbs1lC81MQTcopIVxIeziiFH0GdKQOEOa7dc-0Xt1cvQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIDridbgOuPQi9F88J7WK9gMWoVzaMlylLf18eV9DtTw&s=10"
];

const genderImages = {
  Men: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80"
  ],
  Women: [
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=800&q=80"
  ],
  Kids: [
    "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1556812192-1c8c7e4b5c5a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=800&q=80"
  ]
};

const featuredProducts = [
  ["Urban Runner", "Sneakers", "Women", 2499, "BESTSELLER"],
  ["Classic White", "Sneakers", "Women", 2199, "NEW"],
  ["Street Force", "Sports", "Women", 2899, "TRENDING"],
  ["Pink Comfort", "Casual", "Women", 1899],
  ["Kids Flash Velcro", "Sneakers", "Women", 1299, "HOT"],
  ["Air Motion", "Sports", "Women", 3299],
  ["Elegant Walk", "Formal", "Women", 2699],
  ["Power Kick", "Sports", "Women", 2999],
  ["Modern Muse", "Casual", "Women", 2299, "NEW"],
  ["Daily Bloom", "Sneakers", "Women", 2599, "NEW"],
  ["Petal Sprint", "Sports", "Women", 2799],
  ["Luxe Step", "Formal", "Women", 3099],
  ["Soft Glow", "Casual", "Women", 1999],
  ["City Muse", "Sneakers", "Women", 2499, "NEW"],
  ["Velvet Pace", "Formal", "Women", 3299],
  ["Everyday Bloom", "Casual", "Women", 2199],
  ["Aurora Walk", "Sneakers", "Women", 2399],
  ["Rose Avenue", "Casual", "Women", 2099, "NEW"],
  ["Polished Ease", "Formal", "Women", 2899],
  ["Cloud Muse", "Sports", "Women", 2699],
  ["Blush Motion", "Sneakers", "Women", 2499, "SALE"],
  ["Satin Steps", "Formal", "Women", 3199],
  ["Weekend Charm", "Casual", "Women", 1899],
  ["Daily Ease", "Casual", "Women", 1599],
  ["Mini Runner", "Sports", "Kids", 999],
  ["Black Classic", "Formal", "Men", 2399],
  ["Glow Steps", "Sneakers", "Women", 2499, "SALE"],
  ["Luna Knit", "Sneakers", "Women", 2299, "NEW"],
  ["Blush Pace", "Sports", "Women", 2799],
  ["City Ballet", "Formal", "Women", 1999],
  ["Velvet Muse Heels", "Heels", "Women", 2899, "NEW"],
  ["Marble Court Loafers", "Loafers", "Women", 2499],
  ["Satin Evening Pumps", "Pumps", "Women", 3199],
  ["Breeze Wedge Sandals", "Sandals", "Women", 1799],
  ["Metro Chelsea Boots", "Boots", "Women", 3499],
  ["Daisy Mary Janes", "Flats", "Women", 1699],
  ["Tiny Comet Canvas", "Casual", "Kids", 1199, "NEW"],
  ["Playground Dash", "Sports", "Kids", 1399],
  ["Rainbow Hop Sandals", "Sandals", "Kids", 1099, "SALE"],
  ["Bright Path School Shoes", "School", "Kids", 1499],
  ["Little Trail Boots", "Boots", "Kids", 1799],
  ["Cloud Step Slip-ons", "Casual", "Kids", 1249],
  ["Sunny Velcro Trainers", "Trainers", "Kids", 1149],
  ["Jolly Rain Boots", "Rain Boots", "Kids", 1599],
  ["Star Trek High-tops", "High-tops", "Kids", 1399],
  ["Bumblebee Ballet Flats", "Flats", "Kids", 1049],
  ["Little Wave Flip-flops", "Flip-flops", "Kids", 749],
  ["Comfy Camp Sandals", "Sandals", "Kids", 899]
].map(([name, category, gender, price, badge], index) => ({
  id: index + 1,
  name,
  category,
  gender,
  price,
  oldPrice: price + 700,
  rating: Number((4.3 + (index % 7) / 10).toFixed(1)),
  image: imageUrls[index % imageUrls.length],
  images: [imageUrls[index % imageUrls.length], ...genderImages[gender]],
  badge
}));

const mensProducts = mensImageUrls.map((image, index) => ({
  id: featuredProducts.length + index + 1,
  name: `Men's Essential ${index + 1}`,
  category: ["Sneakers", "Sports", "Casual", "Formal"][index % 4],
  gender: "Men",
  price: 1799 + (index % 8) * 200,
  oldPrice: 2499 + (index % 8) * 200,
  rating: Number((4.3 + (index % 6) / 10).toFixed(1)),
  image,
  images: [image, ...genderImages.Men],
  badge: index % 9 === 0 ? "NEW" : undefined
}));

const kidsProducts = kidsImageUrls.map((image, index) => ({
  id: featuredProducts.length + mensProducts.length + index + 1,
  name: `Kids Play ${index + 1}`,
  category: ["Sneakers", "Sports", "Casual", "Sandals"][index],
  gender: "Kids",
  price: 899 + index * 200,
  oldPrice: 1499 + index * 200,
  rating: Number((4.4 + index / 10).toFixed(1)),
  image,
  images: [image, ...genderImages.Kids],
  badge: index === 0 ? "NEW" : undefined
}));

const generatedProducts = Array.from({ length: 108 }, (_, index) => {
  const id = index + featuredProducts.length + mensProducts.length + kidsProducts.length + 1;
  const gender = ["Men", "Women", "Kids"][index % 3];
  const category = ["Sneakers", "Sports", "Casual", "Formal"][index % 4];
  const price = 999 + (index % 25) * 150;

  return {
    id,
    name: `${gender} ${category} ${id}`,
    category,
    gender,
    price,
    oldPrice: price + 700,
    rating: Number((4.1 + (index % 9) / 10).toFixed(1)),
    image: genderImages[gender][index % genderImages[gender].length],
    images: genderImages[gender],
    badge: index % 11 === 0 ? "NEW" : index % 13 === 0 ? "SALE" : undefined
  };
});

export const products = [...featuredProducts, ...mensProducts, ...kidsProducts, ...generatedProducts];

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("shoestreet-orders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const addOrder = order => {
    setOrders(currentOrders => {
      const updatedOrders = [order, ...currentOrders];

      localStorage.setItem(
        "shoestreet-orders",
        JSON.stringify(updatedOrders)
      );

      return updatedOrders;
    });
  };

  const cancelOrder = orderId => {
    setOrders(currentOrders => {
      const updatedOrders = currentOrders.map(order =>
        order.order === orderId
          ? { ...order, status: "Cancelled" }
          : order
      );

      localStorage.setItem(
        "shoestreet-orders",
        JSON.stringify(updatedOrders)
      );

      const currentOrder = JSON.parse(
        localStorage.getItem("shoestreet-order") || "null"
      );

      if (currentOrder?.order === orderId) {
        localStorage.setItem(
          "shoestreet-order",
          JSON.stringify({ ...currentOrder, status: "Cancelled" })
        );
      }

      return updatedOrders;
    });
  };

  const addToCart = (product, size = 8, quantity = 1) => {
    setCart(currentCart => {
      const key = `${product.id}-${size}`;
      const existing = currentCart.find(item => item.key === key);

      if (existing) {
        return currentCart.map(item =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentCart, { ...product, key, size, quantity }];
    });
  };

  const removeFromCart = key => {
    setCart(currentCart => currentCart.filter(item => item.key !== key));
  };

  const updateCartQuantity = (key, quantity) => {
    if (quantity < 1) {
      removeFromCart(key);
      return;
    }

    setCart(currentCart =>
      currentCart.map(item =>
        item.key === key ? { ...item, quantity } : item
      )
    );
  };

  const toggleWishlist = product => {
    setWishlist(currentWishlist =>
      currentWishlist.some(item => item.id === product.id)
        ? currentWishlist.filter(item => item.id !== product.id)
        : [...currentWishlist, product]
    );
  };

  const isWishlisted = productId =>
    wishlist.some(product => product.id === productId);

  const value = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shipping = subtotal > 0 && subtotal < 3000 ? 99 : 0;

    return {
      products,
      cart,
      wishlist,
      orders,
      cartCount: cart.reduce((count, item) => count + item.quantity, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      isWishlisted
      ,addOrder,
      cancelOrder
    };
  }, [cart, wishlist, orders]);

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
}
