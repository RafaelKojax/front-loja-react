import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { Products } from '../types';
//import { getFullImageUrl } from '../utils/formatImage'; --STRAPI
import { 
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Grid,
    Button,
    CardActions
} from '@mui/material';

const Catalogo: React.FC = () => {
    const dispatch = useDispatch();   
    const [products, setProducts] = useState<Products[]>([]);
    const [carregando, setCarregando] = useState<boolean>(true);
    const [erro, setErro] = useState<boolean>(false);

    useEffect(() => {
        const carregarDados = async () => {
            try {
                setErro(false);
                setCarregando(true);
                //const resposta = await api.get('/products?populate=image'); -- solicitava anexar as imagens do STRAPI
                const resposta = await api.get('/products') //express

                //setProducts(resposta.data.data); -- STRAPI
                setProducts(resposta.data) //express
            } catch (error) {
                console.error("Erro ao carregar:", error);
                setErro(true);
            } finally {
            setCarregando(false);
            }
        };

        carregarDados();
    }, []);

    if (carregando) {
        return <div style={{ padding: '20px' }}>Carregando produtos...</div>;
    }

    if (erro) {
        return <div style={{ padding: '20px', color: 'red' }}>Erro ao conectar com o servidor.</div>;
    }
    
    // adaptando uma imagem padrão para utilizar como produto temporariamente
    //const imageUrl = "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500";
    return (
        <div style={{ padding: '20px' }}>
            <Typography variant="h4" component="h1" gutterBottom>Catálogo de Produtos</Typography>

            {products.length === 0 ? (
                <Typography>Ops, nenhum produto disponível no momento.</Typography>
            ) : (
                <Grid container spacing={3}>
                   
                   {products.map((p: any) => {
                     //const path = p.image?.formats?.medium?.url || p.image?.url; --STRAPI
                     //const imageUrl = getFullImageUrl(path); --STRAPI
                     return (
                        //<Grid size={{ xs:12, sm: 6, md: 4, lg: 3 }} key={p.documentId}> -- STRAPI
                        <Grid size={{ xs:12, sm: 6, md: 4, lg: 3 }} key={p.id}>    
                            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={p.image}
                                    //alt={p.title}
                                    alt={p.name}
                                />
                                <CardContent sx={{ flexGrow: 1 }}>
                                    {/* Mudado de p.title para p.name -- STRAPI*/} 
                                    <Typography variant="h6" noWrap>{p.name}</Typography>

                                    <Typography variant="body2" color="text.secondary" sx={{ height: 40, overflow: 'hidden', mb: 2 }}>
                                        {p.description}
                                    </Typography>
                                    <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                                        <Typography variant="h5" color="primary" fontWeight="bold">
                                            R$ {p.price.toFixed(2)}
                                        </Typography> 
                                    </Box>
                                </CardContent>
                                <CardActions sx={{ p: 2, pt: 0 }}>
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        color="primary"
                                        onClick={ () => dispatch(addToCart(p))}
                                    >
                                        Comprar
                                    </Button>    
                                </CardActions>
                            </Card>
                        </Grid>
                     );
                   })}
                </Grid>  
            )}
        </div>
    );
    
}
export default Catalogo;