import calcTotal from "../Functions/calcTotal";
export default function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const exist = state.items.find(
        (i) => i.id === action.payload.id
      );

      let updatedItems;

      if (exist) {
        // increase quantity
        updatedItems = state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // add new item
        updatedItems = [
          ...state.items,
          { ...action.payload, quantity: 1 },
        ];
      }

      return {
        ...state,
        items: updatedItems,
        total: calcTotal(updatedItems),
      };
    }

    case "INCREMENT": {
      const updatedItems = state.items.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return {
        ...state,
        items: updatedItems,
        total: calcTotal(updatedItems),
      };
    }

    case "DECREMENT": {
      const updatedItems = state.items
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

      return {
        ...state,
        items: updatedItems,
        total: calcTotal(updatedItems),
      };
    }

    case "REMOVE": {
      const updatedItems = state.items.filter(
        (item) => item.id !== action.payload
      );

      return {
        ...state,
        items: updatedItems,
        total: calcTotal(updatedItems),
      };
    }

    default:
      return state;
  }
}