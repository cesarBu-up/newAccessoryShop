import Navbar from '../Navbar';

export default function NavbarExample() {
  return <Navbar cartItemCount={3} onCartClick={() => console.log('Cart clicked')} onSearchToggle={() => console.log('Search toggled')} />;
}
