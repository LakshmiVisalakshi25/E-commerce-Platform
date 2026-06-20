import { MetadataRoute } from "next";

export default function sitemap():
MetadataRoute.Sitemap {
return [
{
url: "http://localhost:3000",
},
{
url: "http://localhost:3000/products",
},
{
url: "http://localhost:3000/cart",
},
{
url: "http://localhost:3000/account",
},
];
}
