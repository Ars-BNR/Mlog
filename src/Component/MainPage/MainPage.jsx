import TrendingSection from '../../ui/TrendingSection/TrendingSection';
import cl from './MainPage.module.css';

const MainPage = () => {
  const trendingProducts = [
    {
      id: 1,
      title: "Playbook'd - Sling Puck",
      subtitle: "SLING PUCK",
      price: 500,
      image: "/Cart.png"
    },
    {
      id: 2,
      title: "PlayBook'd - Hook & Ring",
      subtitle: "HOOK & RING",
      price: 500,
      image: "/Cart.png"
    },
    {
      id: 3,
      title: "PlayBook'd - Chess",
      subtitle: "CHESS",
      price: 650,
      image: "/Cart.png"
    },
    {
      id: 4,
      title: "PlayBook'd - Backgammon",
      subtitle: "BACKGAMMON",
      price: 700,
      image: "/Cart.png"
    }
  ];

  return (
    <main className={cl.main}>
      <TrendingSection products={trendingProducts} />
    </main>
  );
};

export default MainPage;