import { useContext } from 'react';
import { InvoiceContext } from '../context/InvoiceContext';

export function useInvoices() {
  const context = useContext(InvoiceContext);
  
  if (!context) {
    throw new Error('useInvoices must be used within InvoiceProvider');
  }

  const { state, dispatch } = context;

  const addInvoice = (invoice) => {
    dispatch({ type: 'ADD_INVOICE', payload: invoice });
  };

  const updateInvoice = (invoice) => {
    dispatch({ type: 'UPDATE_INVOICE', payload: invoice });
  };

  const deleteInvoice = (id) => {
    dispatch({ type: 'DELETE_INVOICE', payload: id });
  };

  const setFilter = (filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  return {
    invoices: state.invoices,
    filter: state.filter,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    setFilter,
  };
}
