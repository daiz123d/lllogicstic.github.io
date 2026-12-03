import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import PackingPage from '../app/tools/3d-packing/page';

describe('3D Packing page', () => {
  it('renders the container packing workspace', () => {
    render(<PackingPage />);

    expect(screen.getByRole('heading', { name: /bảng điều phối xếp hàng 3d/i })).toBeInTheDocument();
  });
});
