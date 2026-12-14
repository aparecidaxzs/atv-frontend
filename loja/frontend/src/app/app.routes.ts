import { Routes } from '@angular/router';
import { ListaProdutosComponent } from './components/lista-produtos/lista-produtos.component';
import { DetalheProdutoComponent } from './components/detalhe-produto/detalhe-produto.component';

export const routes: Routes = [
  { path: '', component: ListaProdutosComponent },
  { path: 'produto/:id', component: DetalheProdutoComponent },
  { path: '**', redirectTo: '' }
];
