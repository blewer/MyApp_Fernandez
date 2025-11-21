import { ProductListPage } from './product-list.page';

describe('ProductListPage (logic only)', () => {
  let component: ProductListPage;

  beforeEach(() => {
    // Create component instance without Angular testbed to avoid DOM warnings
    component = new ProductListPage();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have products initialized', () => {
    expect(component.products.length).toBeGreaterThan(0);
    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('should add product to cart', () => {
    const product = component.products[0];
    spyOn(console, 'log');

    component.addToCart(product);

    expect(component.cart.length).toBe(1);
    expect(component.cart[0]).toBe(product);
    expect(console.log).toHaveBeenCalledWith(`${product.name} added to cart`, component.cart);
  });

  it('should filter products by search term', () => {
    const searchEvent = { target: { value: 'Mouse' } } as any;
    component.filterProducts(searchEvent);

    expect(component.filteredProducts.length).toBe(1);
    expect(component.filteredProducts[0].name).toBe('Gaming Mouse');
  });

  it('should return empty array if search term does not match', () => {
    const searchEvent = { target: { value: 'NonExistingProduct' } } as any;
    component.filterProducts(searchEvent);

    expect(component.filteredProducts.length).toBe(0);
  });

  it('should show all products if search term is empty', () => {
    const searchEvent = { target: { value: '' } } as any;
    component.filterProducts(searchEvent);

    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('getCartCount should return correct number of items', () => {
    expect(component.getCartCount()).toBe(0);
    component.addToCart(component.products[0]);
    component.addToCart(component.products[1]);
    expect(component.getCartCount()).toBe(2);
  });
});
