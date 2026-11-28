const detailContent = {
};

export function getProductDetails(productId) {
  return detailContent[productId] ?? null;
}
