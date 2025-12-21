import { Box, Group, Text } from '@mantine/core';
import classes from './Logo.module.css';

export const Logo = () => {
   return (
      <Group className={classes.logoContainer} gap="8px">
         <Text className={classes.vegetableText}>Vegetable</Text>
         <Box className={classes.shopBadge}>
            <Text className={classes.shopText}>SHOP</Text>
         </Box>
      </Group>
   );
};