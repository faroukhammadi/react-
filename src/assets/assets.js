import logo from './logo.png';
import search_icon from './search_icon.png';
import profile_icon from './profile_icon.png';
import cart_icon from './cart_icon.png';
import menu_icon from './menu_icon.png';
import hero_img from './hero_img.png';
import p_img1 from './p_img1.png';

export const assets = {
    logo,
    search_icon,
    profile_icon,
    cart_icon,
    menu_icon,
    hero_img
}

export const products = [
    {
        _id: "aaaaa",
        name: "BJJ Gi Blue",
        description: "High quality BJJ Gi",
        price: 100,
        image: [hero_img],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: true
    },
    {
        _id: "aaaab",
        name: "Product 1",
        description: "New arrival product",
        price: 120,
        image: [p_img1],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: true
    }
]