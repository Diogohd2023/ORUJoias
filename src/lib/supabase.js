import { createClient } from "@supabase/supabase-js";

//Criando o cliente e fornecendo a chave e a URL do projeto
export const supabase = createClient(

    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);