-- Criação da tabela de produtos
CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  quantity integer NOT NULL DEFAULT 0,
  price numeric(10,2) NOT NULL DEFAULT 0.00,
  min_quantity integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone NULL DEFAULT now(),
  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_price_check CHECK (price >= 0.0),
  CONSTRAINT products_quantity_check CHECK (quantity >= 0),
  CONSTRAINT products_min_quantity_check CHECK (min_quantity >= 0)
);

-- Configuração de segurança em nível de linha (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Permitir acesso público de leitura (SELECT)
CREATE POLICY "Permitir leitura pública" ON public.products
FOR SELECT
USING (true);

-- Permitir acesso público de inserção (INSERT)
CREATE POLICY "Permitir inserção pública" ON public.products
FOR INSERT
WITH CHECK (true);

-- Permitir acesso público de atualização (UPDATE)
CREATE POLICY "Permitir atualização pública" ON public.products
FOR UPDATE
USING (true)
WITH CHECK (true);

-- Permitir acesso público de exclusão (DELETE)
CREATE POLICY "Permitir exclusão pública" ON public.products
FOR DELETE
USING (true);
