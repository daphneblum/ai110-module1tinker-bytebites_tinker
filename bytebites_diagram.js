const diagram = `
classDiagram
  class Customer {
    +String name
    +List~Transaction~ purchaseHistory
    +verifyUser() Boolean
  }

  class Transaction {
    +String transactionId
    +List~OrderItem~ items
    +computeTotal() Float
  }

  class OrderItem {
    +String name
    +Float price
    +Float popularityRating
    +Category category
  }

  class Category {
    +String name
    +List~OrderItem~ items
    +filterByCategory(name: String) List~OrderItem~
  }

  Customer "1" --> "0..*" Transaction : has purchase history
  Transaction "1" *-- "1..*" OrderItem : groups
  OrderItem "many" --> "1" Category : belongs to
`;

// To render with Mermaid:
// import mermaid from 'mermaid';
// mermaid.initialize({ startOnLoad: false });
// const { svg } = await mermaid.render('bytebites-diagram', diagram);
// document.getElementById('diagram-container').innerHTML = svg;

export default diagram;
