export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">EMI Store</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Making premium technology accessible to everyone with flexible EMI plans backed by mutual funds.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-blue-600">All Products</a></li>
                            <li><a href="#" className="hover:text-blue-600">Smartphones</a></li>
                            <li><a href="#" className="hover:text-blue-600">Laptops</a></li>
                            <li><a href="#" className="hover:text-blue-600">Accessories</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-blue-600">EMI FAQ</a></li>
                            <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Newsletter</h4>
                        <p className="text-sm text-gray-500 mb-4">Subscribe to get the latest offers.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                            />
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">© 2026 EMI Store. All rights reserved.</p>
                    <div className="flex gap-6 text-gray-400">
                        <a href="#" className="hover:text-gray-600">Twitter</a>
                        <a href="#" className="hover:text-gray-600">Instagram</a>
                        <a href="#" className="hover:text-gray-600">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
