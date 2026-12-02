import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "北浜 鮨やまの｜大阪・北浜", "description": "北浜駅4番出口から徒歩2分。赤酢を使った鮨と、季節の魚介を味わうおまかせコース。檜のカウンターを囲み、昼12時・夜19時の一斉開始でお迎えします。", "alternates": {"canonical": "https://kitahama-sushi-yamano.vercel.app/"}, "openGraph": {"title": "北浜 鮨やまの｜大阪・北浜", "description": "北浜駅4番出口から徒歩2分。赤酢を使った鮨と、季節の魚介を味わうおまかせコース。檜のカウンターを囲み、昼12時・夜19時の一斉開始でお迎えします。", "url": "https://kitahama-sushi-yamano.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://kitahama-sushi-yamano.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "北浜 鮨やまの｜大阪・北浜", "description": "北浜駅4番出口から徒歩2分。赤酢を使った鮨と、季節の魚介を味わうおまかせコース。檜のカウンターを囲み、昼12時・夜19時の一斉開始でお迎えします。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"北浜 鮨やまの｜Omakase Sushi", openGraph:{...originalMetadata.openGraph,title:"北浜 鮨やまの｜Omakase Sushi"},twitter:{...originalMetadata.twitter,title:"北浜 鮨やまの｜Omakase Sushi"}};
