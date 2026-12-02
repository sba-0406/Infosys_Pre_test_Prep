import { challengeRows } from './oopChallenge'

const topics = {
  "java": [
    [
      "Classes, objects and references",
      "A class declares fields and methods. Each new object has its own instance fields. A variable of a class type stores a reference.",
      [
        "A reference can point to an object or be null. Assigning one reference to another can give both variables access to the same object.",
        "Java passes every argument by value. An object argument copies the reference value, so both caller and callee can reach the same object."
      ],
      "Draw one box for each new expression and an arrow for each reference. Follow arrows before reading fields.",
      [
        [
          "What prints?",
          "Box a = new Box();\nBox b = a;\nb.n = 7;\nSystem.out.println(a.n);\n// Box has int n = 0;",
          "0|7|Compile-time error",
          1,
          "There is one new Box expression, so a and b point to the same object. Reading a.n after the write returns 7.",
          "Assignment copies the reference. It does not call a copy constructor."
        ],
        [
          "A method sets its Box parameter to null. What happens to the caller’s reference?",
          "",
          "The caller’s reference stays as it was|It becomes null|The object is cloned",
          0,
          "The call copies the reference into a separate parameter variable. Setting that variable to null removes only the callee’s arrow.",
          "A write to a field of the original object would be visible through the caller’s arrow."
        ],
        [
          "What happens on the last line?",
          "Box a = null;\nSystem.out.println(a.n);\n// n is an instance field of Box",
          "Prints 0|NullPointerException|Compile-time error",
          1,
          "The compiler can identify n from the declared type Box. At runtime a is null, so there is no receiver object from which to read n.",
          "An uninitialized object field may default to zero. A null reference is no object."
        ],
        [
          "What prints after edit(a)?",
          "static void edit(Box b) {\n  b.n = 9;\n  b = new Box();\n  b.n = 1;\n}\n// Box has int n = 0;\n// caller: Box a = new Box(); edit(a); print a.n",
          "1|0|9",
          2,
          "The first assignment mutates the original box. Rebinding b makes it point to a second object. The final assignment affects only that new object.",
          "Separate a field mutation from assigning the reference variable."
        ]
      ]
    ],
    [
      "Constructors and initialization",
      "Constructors give an object its initial state. Java also initializes fields before constructor statements run.",
      [
        "A compiler-provided default constructor exists only if the class declares no constructor.",
        "For ordinary Java 17 classes, a constructor starts with explicit this(...) or super(...), or implicitly calls super(). Superclass construction precedes subclass instance initializers and constructor statements."
      ],
      "Trace static initialization once, then superclass instance initialization, then subclass fields and constructor body.",
      [
        [
          "What happens when compiling this?",
          "class Box { Box(int n) {} }\n// elsewhere: new Box();",
          "Works using a default constructor|Compile-time error|A runtime exception",
          1,
          "Declaring Box(int) stops the compiler from supplying Box(). Zero arguments cannot match the declared constructor.",
          "A zero-argument constructor you write yourself is different from the compiler’s default constructor."
        ],
        [
          "What is the order for one construction?",
          "class A { A() { System.out.print(\"A\"); } }\nclass B extends A {\n  { System.out.print(\"I\"); }\n  B() { System.out.print(\"B\"); }\n}\n// new B();",
          "BIA|IAB|AIB",
          2,
          "B implicitly invokes super(), so A prints first. B’s instance initializer prints I. B’s constructor body then prints B.",
          "The order of class declarations in the file does not control initialization."
        ],
        [
          "What prints in the superclass constructor?",
          "class A { A() { show(); } void show() {} }\nclass B extends A {\n  int n = 5;\n  void show() { System.out.print(n); }\n}\n// new B();",
          "5|0|Compile-time error",
          1,
          "Dynamic dispatch calls B.show while A is still constructing. B.n has its default int value 0. Its initializer assigning 5 runs after the superclass constructor returns.",
          "Avoid overridable calls in constructors when subclasses need initialized fields."
        ],
        [
          "A has only A(int). What must a direct subclass constructor do?",
          "",
          "Call an available A constructor, directly or through another constructor in the same subclass|Use implicit super()|Inherit A(int) as its constructor",
          0,
          "The implicit no-argument super() has no matching target. One constructor in the subclass chain must explicitly invoke an accessible A(int).",
          "Constructors are not inherited as members."
        ]
      ]
    ],
    [
      "Encapsulation, visibility and final",
      "Encapsulation keeps callers on a stable public interface while the object enforces its own rules.",
      [
        "Private members are restricted to their declaring class and permitted nested contexts. Package-private has no accessibility modifier. Java protected adds subclass access with special receiver rules outside the package.",
        "A final reference cannot be reassigned after initialization. The referenced object can still be mutable."
      ],
      "Identify the caller’s class and package, then separate permission to access from permission to reassign.",
      [
        [
          "Which action is allowed after this declaration?",
          "final List<String> names = new ArrayList<>();",
          "names.add(\"Ada\")|names = new ArrayList<>()|Reassigning names via a setter",
          0,
          "The final restriction is on the variable. add mutates the ArrayList while the variable keeps pointing at it.",
          "Final is not a guarantee of deep immutability."
        ],
        [
          "What does leaving off public, protected and private mean for a field?",
          "",
          "Accessible within its package|Public to all packages|Inherited outside the package as protected",
          0,
          "An ordinary class member with no access keyword has package access. A class in another package does not get access merely by being a subclass.",
          "A top-level class with no access modifier is likewise package-private."
        ],
        [
          "Outside package p, subclass B extends public A. Which protected access is legal inside B?",
          "// A in package p declares: protected int x;\n// B in package q declares: void check(A a, B b) { ... }",
          "a.x|b.x|Both",
          1,
          "Across package boundaries, B’s subclass access to an instance member requires a receiver whose compile-time type is B or a subclass of B. The variable a is typed as A.",
          "Even if a happens to refer to a B at runtime, the static type in the expression is A."
        ],
        [
          "Can an override of a public method be protected?",
          "",
          "Yes, protected is still visible to subclasses|No, that weakens access|Only if the return type is covariant",
          1,
          "Callers allowed to invoke the original public method must still have access when the object is a subtype. An override cannot reduce visibility.",
          "Covariant returns change the result type, not the visibility requirement."
        ]
      ]
    ],
    [
      "Inheritance and runtime dispatch",
      "A superclass reference can point at a subclass instance. The compiler and runtime answer different questions.",
      [
        "The declared type determines which methods and fields are available to the compiler. For a chosen overridable instance method, the actual object selects the implementation.",
        "Fields and static methods can be hidden. Accessing these through a reference resolves from the compile-time type."
      ],
      "Ask first whether the expression compiles. Then ask whether the member is an instance method, field, or static method.",
      [
        [
          "What prints?",
          "class A { String f() { return \"A\"; } }\nclass B extends A { String f() { return \"B\"; } }\n// A x = new B(); System.out.print(x.f());",
          "A|B|Compile-time error",
          1,
          "A declares f, so the call compiles. B overrides that method, and the receiver is a B, so B’s body runs.",
          "The variable type controls selection of a signature, not the runtime override implementation."
        ],
        [
          "What prints?",
          "class A { int n = 1; }\nclass B extends A { int n = 2; }\n// A x = new B(); System.out.print(x.n);",
          "1|2|Compile-time error",
          0,
          "Field access uses the compile-time type A and selects A.n. The B object can contain both the inherited field and B’s separately declared field.",
          "Fields do not dispatch like overridable methods."
        ],
        [
          "What prints?",
          "class A { static String f() { return \"A\"; } }\nclass B extends A { static String f() { return \"B\"; } }\n// A x = new B(); System.out.print(x.f());",
          "B|A|Compile-time error",
          1,
          "The static method resolves using A. B’s static f hides A.f rather than overriding it. Prefer A.f() to make the selection explicit.",
          "Writing an invocation through an object variable does not make a static method virtual."
        ],
        [
          "What happens on the cast?",
          "A a = new A();\nB b = (B) a;\n// B extends A",
          "Compile-time error|a becomes a B|ClassCastException",
          2,
          "The types are related, so Java can compile the cast. The referenced object is actually an A, so the runtime check fails.",
          "Casting does not transform or recreate an object."
        ]
      ]
    ],
    [
      "Overloads, boxing and varargs",
      "Overloading gives one name multiple parameter lists. Java chooses a signature during compilation.",
      [
        "Fixed-arity applicability without boxing is considered before loose invocation with boxing. Variable-arity invocation is considered afterward if earlier phases find no applicable method.",
        "Among applicable methods Java tries to choose the most specific one. Unrelated reference types can make f(null) ambiguous."
      ],
      "Write the compile-time types of each argument. Find the earliest applicable phase, then choose the most specific signature.",
      [
        [
          "Which overload wins for f(1)?",
          "static void f(long n) {}\nstatic void f(Integer n) {}",
          "f(long)|f(Integer)|Ambiguous",
          0,
          "The literal 1 is int. Converting int to long is primitive widening in the strict phase. Boxing to Integer is only considered later.",
          "A wrapper that looks like the same kind of number does not beat earlier applicability."
        ],
        [
          "Which overload wins for f(null)?",
          "static void f(Object x) {}\nstatic void f(String x) {}",
          "f(Object)|f(String)|Ambiguous",
          1,
          "null is applicable to both reference parameters. Since String is a subtype of Object, f(String) is more specific.",
          "Any exception would depend on what the chosen method then does with null."
        ],
        [
          "Which result occurs at f(null)?",
          "static void f(Integer n) {}\nstatic void f(String s) {}",
          "Calls f(Integer)|Calls f(String)|Compile-time ambiguity",
          2,
          "Both can accept a null reference. Neither Integer nor String is a subtype of the other, so Java cannot choose one most specific method.",
          "Cast null to a specific reference type to choose that overload."
        ],
        [
          "What prints?",
          "class A { void f(Object x) { System.out.print(\"A\"); } }\nclass B extends A { void f(String x) { System.out.print(\"B\"); } }\n// A a = new B(); a.f(\"hi\");",
          "A|B|Ambiguous",
          0,
          "The receiver’s declared type is A, which offers only f(Object). B.f(String) has a different parameter list and does not override f(Object), so A’s implementation runs.",
          "The runtime does not repeat overload selection using the receiver’s actual class."
        ]
      ]
    ],
    [
      "Abstract classes and interfaces",
      "Abstract classes can share implementation and instance state. Interfaces define behavior a class promises to provide.",
      [
        "An abstract class can have fields, constructors, and concrete methods. A concrete subclass must implement its remaining abstract methods.",
        "A type can implement multiple interfaces. A more specific default can win, while unrelated competing defaults generally require an explicit override."
      ],
      "List the inherited implementations first. Look for concrete superclass methods and conflicting defaults before assuming the class compiles.",
      [
        [
          "Which is legal in an abstract class?",
          "",
          "A constructor used by subclasses|Direct new on the abstract class itself|Two direct superclass clauses",
          0,
          "A concrete subclass invokes its abstract superclass constructor to initialize inherited state. The abstract class itself cannot be directly instantiated.",
          "The abstract modifier prevents direct instantiation, not initialization as part of a subclass."
        ],
        [
          "Two unrelated interfaces provide the same default m(). A class implements both. What must it do?",
          "",
          "Choose the first interface automatically|Provide its own resolution|Call both defaults automatically",
          1,
          "The defaults are unrelated and neither wins on specificity. The class can override m and optionally delegate to one direct interface default using InterfaceName.super.m().",
          "Order in the implements clause does not establish priority."
        ],
        [
          "Which implementation runs?",
          "interface I { default String f() { return \"I\"; } }\nclass A { public String f() { return \"A\"; } }\nclass B extends A implements I {}\n// new B().f()",
          "I.f|A.f|Compile-time conflict",
          1,
          "B inherits a concrete public superclass method with the required signature. That class implementation takes precedence over I’s default.",
          "Default methods are fallback behavior, not a way to displace superclass methods."
        ],
        [
          "What is an ordinary interface field int LIMIT = 10 implicitly?",
          "",
          "private final instance field|public volatile field|public static final field",
          2,
          "Interface fields are constants attached to the interface. A caller can use the interface name to read LIMIT.",
          "An interface does not hold independent instance-field values for each implementing object."
        ]
      ]
    ],
    [
      "Equality, hashing and immutability",
      "Identity asks whether two references point to one object. Equality can express whether two separate objects represent the same value.",
      [
        "For reference operands, == tests identity. equals can implement value equality. Classes inheriting Object.equals keep identity-based equality.",
        "Equal objects must produce equal hash codes. Unequal objects can share a hash. Do not mutate the fields affecting equality while a key is stored in a hash-based collection."
      ],
      "Trace identity, equals, and hashCode separately. Mark which fields the class uses for its logical identity.",
      [
        [
          "What pair is printed?",
          "String a = new String(\"x\");\nString b = new String(\"x\");\nSystem.out.print((a == b) + \" \" + a.equals(b));",
          "true true|false true|false false",
          1,
          "Each new expression creates a separate String instance. String.equals compares the characters, which match.",
          "String interning examples do not change what these explicit new expressions do."
        ],
        [
          "Two unequal objects have the same hash code. Is that allowed?",
          "",
          "Yes, a collision|No, hash codes are unique|Only if both are null",
          0,
          "A hash code is a bucket-selection aid, not a complete identity. The collection can compare keys for equality inside the chosen bucket.",
          "The contract is equal implies same hash. The reverse implication is false."
        ],
        [
          "What can happen after mutating a key’s hash-relevant field while it is stored in a HashMap?",
          "",
          "A later lookup can miss the entry|The map always moves the key automatically|The compiler rejects the mutation",
          0,
          "The insertion used the original hash to decide where to store the entry. A later lookup with a changed hash can look in the wrong place.",
          "Use immutable equality fields or remove the key before changing them."
        ],
        [
          "Does Collections.unmodifiableList(list) guarantee its contents can never change?",
          "",
          "Yes, it creates a deep copy|No, it can reflect changes made to the underlying list|Yes, if the reference is final",
          1,
          "The wrapper rejects mutators called through the wrapper. If another reference modifies the backing list, the view can show that modification.",
          "Distinguish a read-only view, an independent snapshot, and deep immutability of elements."
        ]
      ]
    ],
    [
      "Exceptions and override contracts",
      "A checked exception is subject to compile-time handling rules. Overriding methods preserve the contracts callers already rely on.",
      [
        "An override can omit or narrow checked exceptions. It cannot freely add broader checked exceptions.",
        "Catch matching at runtime differs from catch reachability at compile time. Try-with-resources closes resources in reverse declaration order."
      ],
      "Mark where normal execution stops, which catch applies, and which cleanup runs afterward.",
      [
        [
          "A parent method declares IOException. Which checked declaration is allowed in the override?",
          "",
          "throws Exception|throws FileNotFoundException|throws Throwable",
          1,
          "FileNotFoundException is a subtype of IOException, so callers already prepared for IOException can handle it. The other options broaden the checked contract.",
          "Unchecked exceptions are not restricted by this checked exception rule."
        ],
        [
          "What returns here?",
          "static int f() {\n  try { return 1; }\n  finally { return 2; }\n}",
          "1|2|Compile-time error",
          1,
          "The try body has a pending return value 1. The finally body itself returns 2, replacing that pending outcome.",
          "Returning from finally can also swallow an exception. It is usually a poor design."
        ],
        [
          "Two resources a then b open successfully. Both close normally. Which order closes them?",
          "",
          "a then b|b then a|The order is undefined",
          1,
          "Resources close in reverse declaration order. b was acquired last and is closed first.",
          "If opening b fails, a should still be closed by try-with-resources."
        ],
        [
          "The try body throws X. Closing the resource throws Y. What normally reaches the caller?",
          "",
          "Y replaces X|X with Y suppressed|Neither exception",
          1,
          "The body’s exception remains primary. The close exception is available through the primary exception’s suppressed list.",
          "This differs from manually throwing a new exception from a finally block."
        ]
      ]
    ],
    [
      "Generics, variance and erasure",
      "Generic types let Java check element types at compile time. Type erasure explains several restrictions and surprising collisions.",
      [
        "List<Integer> is not a subtype of List<Number>. Use ? extends to read a producer and ? super to write a consumer.",
        "Overloads must still have distinct signatures after type erasure. Collections store reference types, so primitives use wrappers."
      ],
      "For a wildcard, ask what unknown concrete element type could be hiding behind it. For an overload, erase the type arguments.",
      [
        [
          "Which assignment compiles?",
          "List<Integer> ints = new ArrayList<>();",
          "List<Number> n = ints;|List<? extends Number> n = ints;|List<Object> n = ints;",
          1,
          "The wildcard accepts a list of an unknown subtype of Number. A plain List<Number> would let callers insert a Double into a list that promises to hold Integers.",
          "Array covariance has different rules and runtime checks."
        ],
        [
          "Which operation is safe through List<? super Integer>?",
          "",
          "Add an Integer|Read any element directly into an Integer variable|Treat the list as List<Double>",
          0,
          "The underlying list can be of Integer, Number, or Object. Each can accept Integer values. A read is only statically guaranteed to be Object.",
          "For extends, reading is stronger but adding a non-null element is generally unsafe."
        ],
        [
          "Can these two overloads coexist in one class?",
          "void f(List<String> x) {}\nvoid f(List<Integer> x) {}",
          "Yes|No, both erase to f(List)|Yes if one returns int",
          1,
          "Erasure removes the element type parameter from each signature. Both methods would have the same erased parameter list.",
          "Changing only the return type does not create a legal overload."
        ],
        [
          "What prints?",
          "List<Integer> a = new ArrayList<>(List.of(1, 2, 3));\na.remove(1);\nSystem.out.println(a);",
          "[2, 3]|[1, 3]|[1, 2, 3]",
          1,
          "The int argument matches remove(int index), so the element at index 1, which is 2, is removed.",
          "Use Integer.valueOf(1) to select remove(Object) and remove the value 1."
        ]
      ]
    ],
    [
      "Arrays, boxing and null",
      "Some failures happen after the compiler has accepted the expression. Arrays and autounboxing are common examples.",
      [
        "Java arrays of reference types are covariant and keep their actual component type at runtime.",
        "Autounboxing a null wrapper throws NullPointerException. Compare wrapper values with equals or unbox deliberately when null has been handled."
      ],
      "Write both the declared type and runtime type. Note any automatic conversions before evaluating the operation.",
      [
        [
          "What happens at assignment?",
          "Number[] a = new Integer[1];\na[0] = 2.5;",
          "Compile-time error|ArrayStoreException|The value is saved",
          1,
          "Number[] can refer to Integer[] through covariance. The compiler sees a Number-compatible Double. At runtime, the actual array rejects a Double element.",
          "Generic lists prevent the corresponding unsafe assignment earlier."
        ],
        [
          "What happens here?",
          "Integer n = null;\nint value = n;",
          "value is 0|NullPointerException|Compile-time error",
          1,
          "The conversion to int requires unboxing n, effectively calling intValue on it. The receiver is null.",
          "The default field value of an int is irrelevant because the expression must evaluate before assignment."
        ],
        [
          "What happens?",
          "String s = null;\nSystem.out.print(s instanceof String);",
          "true|false|NullPointerException",
          1,
          "instanceof checks whether a non-null runtime object is compatible with the type. null has no runtime object, so the result is false.",
          "A cast of null to a compatible reference type can succeed while still producing null."
        ],
        [
          "How should separately obtained Integer objects be compared for numeric equality without relying on caching?",
          "",
          "Use == between reference operands|Use equals with a null check as needed|Compare System.identityHashCode",
          1,
          "Integer.equals compares two Integer values. == between references compares identity, and reuse of cached wrapper objects can make some identity tests appear value-based.",
          "A comparison mixing int and Integer can trigger unboxing, which introduces a null case."
        ]
      ]
    ],
    [
      "Composition, records and sealed hierarchies",
      "Choose the relationship that reflects the domain. These examples assume Java 17.",
      [
        "Composition gives one object a collaborator. Inheritance models a subtype that can honor the parent type’s contract.",
        "A record has named components and generated accessors and value-oriented member implementations. Sealed types restrict their direct permitted subtypes."
      ],
      "Decide whether the example promises substitute behavior, permanent reference assignment, or actual deep immutability.",
      [
        [
          "A report delegates formatting to a supplied Formatter. What relationship is this?",
          "",
          "Composition and delegation|Method hiding|Constructor overloading",
          0,
          "The report holds a formatter reference and asks it to perform a task. The report does not need to be a subtype of formatter.",
          "A collaborator can be replaced independently and supplied in a test."
        ],
        [
          "Is the list inside record Team(List<String> members) automatically copied?",
          "",
          "Yes, deeply|Yes, shallowly|No, supply a copy yourself if needed",
          2,
          "The record stores the supplied reference. The component field is final, but a mutable backing list can still be changed.",
          "An accessor exposing a mutable object can allow callers to mutate it as well."
        ],
        [
          "Which direct subclass declaration can reopen a sealed hierarchy?",
          "sealed class Shape permits Polygon {}\n// choose the modifier for class Polygon extends Shape",
          "final|non-sealed|abstract alone",
          1,
          "A permitted ordinary direct subclass can use non-sealed to allow unrestricted further subclassing. final ends the branch, and sealed restricts it further.",
          "abstract alone does not define how the branch handles the seal."
        ],
        [
          "An override named clone creates another instance. Does cloning automatically deep-copy all nested objects?",
          "",
          "Always|No, Object.clone normally copies fields shallowly|Only if fields are final",
          1,
          "A field-by-field copy of an object copies any references found in its fields. The original and clone can still share nested objects.",
          "Use explicit copy logic when nested mutable data must become independent."
        ]
      ]
    ],
    [
      "Nested classes, lambdas and dispatch review",
      "Nested types and callbacks apply the same reference and method rules in new contexts.",
      [
        "A non-static inner instance has an enclosing instance. A static nested class has no such implicit outer instance.",
        "A lambda can capture local variables only if they are final or effectively final. A private method is not overridden by a subclass method of the same name."
      ],
      "Identify which object owns this, which variables are captured, and whether the selected method participates in overriding.",
      [
        [
          "Which construction fits a non-static inner class I?",
          "class Outer { class I {} }\nOuter o = new Outer();",
          "new Outer.I()|o.new I()|new I() anywhere",
          1,
          "The inner instance needs an enclosing Outer instance. o.new I() supplies it.",
          "A static nested class can instead be constructed through the enclosing type name."
        ],
        [
          "Does this compile?",
          "int n = 1;\nRunnable r = () -> System.out.println(n);\nn++;",
          "Yes|No, n is not effectively final|Only if r.run() is never called",
          1,
          "The increment reassigns the local variable n, so it is not effectively final. The lambda illegally captures it even if never invoked.",
          "Mutating an object referred to by an effectively final variable is a different operation."
        ],
        [
          "What prints?",
          "class A {\n  private String f() { return \"A\"; }\n  String call() { return f(); }\n}\nclass B extends A { String f() { return \"B\"; } }\n// new B().call()",
          "A|B|Compile-time error",
          0,
          "A.call refers to A’s private method. B’s equally named method is unrelated for overriding, so the call returns A.",
          "If A.f were accessible and B legally overrode it, runtime dispatch could select B.f."
        ],
        [
          "In an ordinary lambda, what does this refer to?",
          "",
          "The lambda object|The enclosing this, when one exists|The SAM interface type",
          1,
          "A lambda does not introduce a new this binding. In an instance method, this still refers to the enclosing object.",
          "An anonymous class instance has its own this."
        ]
      ]
    ]
  ],
  "python": [
    [
      "Names, objects and mutability",
      "A Python name refers to an object. Assignment changes a binding, while mutating an object changes what all its aliases can observe.",
      [
        "Use is for identity and == for equality. A separate list can have equal elements.",
        "Arguments bind local parameter names to the same passed objects. A method can mutate a shared object without rebinding the caller’s name."
      ],
      "Draw one box per constructed object, then trace which names point to it.",
      [
        [
          "What prints?",
          "a = [1]\nb = a\nb.append(2)\nprint(a)",
          "[1]|[1, 2]|None",
          1,
          "Only one list is constructed. Assignment makes b another name for it. append mutates that same list, so a displays its new contents.",
          "The return value of append is None, but print displays the list, not the return value."
        ],
        [
          "What prints?",
          "a = [1]\nb = [1]\nprint(a is b, a == b)",
          "True True|False True|False False",
          1,
          "The two list literals create separate objects. List equality compares their elements, which match.",
          "Do not use is for value equality. Use it for identity checks such as x is None."
        ],
        [
          "What prints?",
          "def edit(items):\n    items.append(2)\n    items = [9]\na = [1]\nedit(a)\nprint(a)",
          "[9]|[1]|[1, 2]",
          2,
          "append mutates the list referenced by a. The later assignment rebinds the local name items to another list without changing a.",
          "Mutating the shared object and assigning the parameter are separate operations."
        ],
        [
          "What prints?",
          "a = [[1]]\nb = a.copy()\nb[0].append(2)\nprint(a)",
          "[[1]]|[[1, 2]]|An exception",
          1,
          "copy constructs an independent outer list, then copies its element references. The inner list is shared, so mutating it is visible through both outer containers.",
          "A shallow copy does not recursively duplicate mutable objects."
        ]
      ]
    ],
    [
      "Classes, self and instance attributes",
      "A class body creates attributes on the class. A method can use self to read or write attributes on one particular instance.",
      [
        "Calling a normal method through an instance binds that instance as the first argument.",
        "An ordinary attribute on the instance can shadow an ordinary class attribute. Mutating a shared class-level object does not create a new instance attribute."
      ],
      "Track dot lookup separately from dot assignment. Ask where the stored value actually lives.",
      [
        [
          "What prints?",
          "class Box:\n    color = \"red\"\na = Box()\nb = Box()\na.color = \"blue\"\nprint(a.color, b.color, Box.color)",
          "blue blue blue|blue red red|red red red",
          1,
          "a.color = ... adds an instance attribute on a. b does not have an instance color, so it reads the class attribute red, which also remains on Box.",
          "Assigning self.color and assigning Box.color affect different namespaces."
        ],
        [
          "What prints?",
          "class Team:\n    members = []\na, b = Team(), Team()\na.members.append(\"Ada\")\nprint(b.members)",
          "[]|[\"Ada\"]|AttributeError",
          1,
          "a.members finds the class-level list and mutates it. b.members reads that same list. Give each instance a list in __init__ for independent membership.",
          "append changes the found object. An assignment a.members = [...] would create an instance attribute instead."
        ],
        [
          "What prints?",
          "class Box:\n    n = 5\nb = Box()\nb.n += 1\nprint(Box.n, b.n)",
          "6 6|5 6|5 5",
          1,
          "Read b.n as 5 from the class, calculate 6, then store that integer on b. The class still holds 5.",
          "Augmented assignment follows both a read and a write. In-place list behavior can differ."
        ],
        [
          "What prints?",
          "class Box:\n    def show(self):\n        return self.n\nb = Box()\nb.n = 8\nf = b.show\nprint(f())",
          "8|TypeError: missing self|None",
          0,
          "Reading b.show creates a bound method containing b and the original function. Calling f() automatically supplies b as self.",
          "Box.show is accessed through the class and can be called with b explicitly."
        ]
      ]
    ],
    [
      "Construction and mutable defaults",
      "__new__ creates or returns an instance. __init__ initializes it after creation, when applicable.",
      [
        "__init__ must return None. Returning another object from __new__ can skip the usual initialization step.",
        "Default argument objects are created when the function definition runs. Reusing a mutable default can share state across separate instances."
      ],
      "Trace creation first, initialization second, and note when each default value is allocated.",
      [
        [
          "What happens?",
          "class A:\n    def __init__(self):\n        return 7\nA()",
          "The constructor produces 7|TypeError|A is created and 7 is ignored",
          1,
          "After construction, Python checks the return value of __init__. A non-None result violates the initializer contract and raises TypeError.",
          "Return a different value from a factory or customize creation through __new__."
        ],
        [
          "What prints?",
          "class Bag:\n    def __init__(self, items=[]):\n        self.items = items\na, b = Bag(), Bag()\na.items.append(1)\nprint(b.items)",
          "[]|[1]|TypeError",
          1,
          "The list default is created once when the function is defined. Both calls use that same list, and __init__ stores it by reference on both bags.",
          "Use items=None and construct a fresh list inside the initializer if the caller supplied none."
        ],
        [
          "What prints?",
          "class A:\n    def __new__(cls):\n        return 7\n    def __init__(self):\n        print(\"init\")\nprint(A())",
          "init then 7|7 only|TypeError",
          1,
          "__new__ returns an int instead of an A instance. The usual call to A.__init__ is skipped. print gets 7.",
          "The requirement to return None applies to __init__, not __new__."
        ],
        [
          "A subclass defines its own __init__ but omits super().__init__(). Does the parent initializer automatically run?",
          "",
          "Always|No, the subclass must call it if needed|Only for multiple inheritance",
          1,
          "The subclass implementation shadows the inherited initializer. If the base initializes important attributes, explicitly cooperate with super() or provide equivalent initialization.",
          "If the subclass defines no initializer, it can inherit the parent’s method."
        ]
      ]
    ],
    [
      "Instance, class and static methods",
      "Method decorators change what Python passes implicitly when a function is accessed through a class or instance.",
      [
        "A normal bound method receives the instance. A classmethod can receive the subclass as cls.",
        "A staticmethod receives neither self nor cls automatically."
      ],
      "Identify the expression before the dot and the decorator. Then count the arguments actually passed.",
      [
        [
          "What prints?",
          "class A:\n    @classmethod\n    def label(cls):\n        return cls.__name__\nclass B(A):\n    pass\nprint(B.label())",
          "A|B|TypeError",
          1,
          "The function is inherited from A. Attribute access through B binds cls to B, so its class name is returned.",
          "Where the function is defined and which class is bound may differ."
        ],
        [
          "What is passed automatically to @staticmethod when called via an instance?",
          "",
          "The instance|Its class|Neither",
          2,
          "The descriptor exposes the underlying function without binding a receiver. Pass every parameter the function needs explicitly.",
          "A static method can still call other functions. It simply lacks automatic instance or class binding."
        ],
        [
          "Which approach keeps an inherited factory subclass-aware?",
          "",
          "Use @classmethod and return cls(...)|Hard-code return Base(...)|Use @staticmethod to receive cls automatically",
          0,
          "Calling Sub.factory() binds cls to Sub. Constructing cls(...) then honors the subclass, provided its constructor is compatible.",
          "A staticmethod does not inject cls, and calling Base directly always creates Base."
        ],
        [
          "What prints?",
          "class A:\n    def f(self):\n        return \"ok\"\na = A()\nprint(A.f(a))",
          "ok|TypeError|A class object",
          0,
          "Getting f from A gives the function without an instance already supplied. The explicit a fills the self parameter.",
          "a.f() would bind a automatically, so you would omit the explicit argument there."
        ]
      ]
    ],
    [
      "Encapsulation, properties and name mangling",
      "Python uses conventions and managed attributes to protect invariants. Properties expose attribute syntax while running getter or setter code.",
      [
        "A single leading underscore signals internal use. Double-leading names such as __balance are mangled in the class body, without acting as security barriers.",
        "A property without a setter rejects ordinary assignment. A property setter should store to a separate attribute to avoid recursion."
      ],
      "Find the attribute name stored or resolved, including any mangling. Then determine whether lookup or assignment invokes a property.",
      [
        [
          "What can class B use to refer explicitly to A’s mangled __x field on a B instance?",
          "class A:\n    def __init__(self):\n        self.__x = 1\nclass B(A):\n    pass",
          "self._A__x|self._B__x|self.__x inside B",
          0,
          "A’s class body compiles __x to _A__x. A reference to __x written in B would instead be mangled using B’s name.",
          "Explicit mangled access can work but breaks encapsulation and is not an ordinary public API."
        ],
        [
          "What does assigning obj.amount do when amount is a read-only property?",
          "",
          "Creates a normal instance value that shadows it|Raises AttributeError|Silently changes the getter",
          1,
          "A property acts as a data descriptor. Assigning through a read-only property tries its set behavior, which raises rather than falling back to an instance attribute.",
          "An ordinary class attribute can be shadowed. A property has different lookup precedence."
        ],
        [
          "What happens when you set obj.x = 3?",
          "@x.setter\ndef x(self, value):\n    self.x = value",
          "Stores 3 once|Calls the setter recursively|Automatically stores _x",
          1,
          "The write to self.x invokes the same setter again with the same value. With no stopping condition it continues until RecursionError.",
          "Store to a different field, commonly self._x."
        ],
        [
          "What does __secret primarily prevent?",
          "",
          "All external access|Accidental name collisions with subclasses|Creating an instance dictionary",
          1,
          "Mangling includes the defining class name, allowing subclasses to declare their own __secret without unintentionally overriding the base attribute.",
          "Someone who knows the mangled name can still read it in ordinary cases."
        ]
      ]
    ],
    [
      "Inheritance, MRO and super",
      "The method resolution order (MRO) is the ordered class search path. super() advances along it.",
      [
        "Python uses C3 linearization to preserve local base ordering and monotonicity. In a cooperative diamond, each participating method calls super() once.",
        "Calling a base class by name can bypass the cooperative chain or visit a common ancestor more than once."
      ],
      "Write the receiver’s MRO. For each super() call, continue after the class that defined that method.",
      [
        [
          "For D(B, C), where B(A) and C(A), what is D.__mro__?",
          "",
          "D, B, A, C, object|D, B, C, A, object|D, C, B, A, object",
          1,
          "B must precede C because of D’s base list, and both must precede their shared ancestor A. The resulting order puts A once after both.",
          "A depth-first traversal would incorrectly put the shared ancestor before C here."
        ],
        [
          "In that diamond, B.f calls super().f() on a D instance. If C defines f, what runs next?",
          "",
          "A.f|C.f|B.f again",
          1,
          "The relevant MRO is D, B, C, A. super() inside B resumes its search after B and finds C.f.",
          "super() means next in the receiver’s MRO, not necessarily the lexical class’s direct base."
        ],
        [
          "Can these bases be combined?",
          "class A: pass\nclass B(A): pass\nclass C(A, B): pass",
          "Yes, C searches A before B|No, inconsistent MRO|Yes, C removes B from the base list",
          1,
          "C requires A before B through its listed bases, while B’s inheritance requires B before A. C3 cannot satisfy both requirements, so class creation raises TypeError.",
          "If written as C(B, A), those precedence constraints are compatible."
        ],
        [
          "In a cooperative diamond, why should each __init__ call super() with compatible arguments?",
          "",
          "To let each next class initialize once in MRO order|To force a second call to the nearest parent|To ignore initialization in sibling classes",
          0,
          "D’s MRO may pass through B and C before A. Each compatible super call continues the chain. If one method stops it, later initialization can be skipped.",
          "Hard-coding A.__init__ inside B bypasses C when the receiver’s MRO expects C next."
        ]
      ]
    ],
    [
      "Polymorphism, duck typing and ABCs",
      "Polymorphism lets one caller work with several object types. Python can use an informal behavior protocol or an explicit interface-like contract.",
      [
        "Duck typing relies on supported operations. ABCs can declare required abstract methods. Protocols are mainly for structural static typing.",
        "Redefining a method name in a class body replaces the old definition. Ordinary runtime calls do not choose overloaded definitions by parameter type."
      ],
      "Distinguish checking a nominal type, checking structural compatibility, and just calling a needed operation.",
      [
        [
          "What happens if no concrete method implements an inherited @abstractmethod?",
          "",
          "The subclass cannot be instantiated while abstract|Python inserts a no-op method automatically|The abstract method is removed",
          0,
          "ABCMeta tracks unimplemented abstract names. A subclass can be defined but cannot be instantiated until those names have concrete implementations.",
          "An abstract method can contain a body and still be marked abstract."
        ],
        [
          "What happens here?",
          "class C:\n    def f(self, x): return 1\n    def f(self, x, y): return 2\nprint(C().f(0))",
          "1|2|TypeError",
          2,
          "The second def binds the same name f in the class dictionary, replacing the first. The remaining function requires x and y, but the call supplies only x.",
          "typing.overload describes signatures to a checker and needs one runtime implementation."
        ],
        [
          "Can a formatter function call obj.write without checking whether obj inherits a particular class?",
          "",
          "Yes, if obj provides a compatible write behavior|No, Python requires nominal inheritance for attributes|Only if obj uses __slots__",
          0,
          "The call resolves the attribute at runtime. Different types can work as long as write is callable and honors the behavior the function expects.",
          "Matching a method name alone does not guarantee matching semantics."
        ],
        [
          "What does registering a class as a virtual subclass of an ABC do?",
          "",
          "Copies the ABC’s methods into it|Can make isinstance and issubclass recognize it|Inserts the ABC into its MRO",
          1,
          "Registration changes how the ABC recognizes the registered type. It does not supply missing methods or alter normal lookup order.",
          "A virtual subclass must still implement the behavior independently."
        ]
      ]
    ],
    [
      "Equality, hashing and collection keys",
      "Identity, equality, and hashing answer different questions. Collections rely on a consistent relationship between them.",
      [
        "Objects equal under == should have equal hashes whenever they are hashable. Two unequal values may collide.",
        "A class defining __eq__ without supplying a compatible __hash__ is usually unhashable. Returning NotImplemented allows Python to try another comparison."
      ],
      "Read the equality contract, then ask which values are stable while used as keys.",
      [
        [
          "What happens here?",
          "class Key:\n    def __eq__(self, other):\n        return isinstance(other, Key)\nprint(hash(Key()))",
          "Prints an identity hash|TypeError|Prints 0",
          1,
          "Class creation sets __hash__ to None when __eq__ is defined without an explicit hash. hash() then raises TypeError for Key instances.",
          "Providing a compatible hash is necessary if value-equal Key objects should be usable in dictionaries."
        ],
        [
          "Which value is usually appropriate to return from __eq__ for an unsupported type?",
          "",
          "NotImplemented|NotImplementedError|True",
          0,
          "NotImplemented tells the comparison machinery to try the other operand’s implementation or a fallback. It is a sentinel value, not an exception class.",
          "Returning False immediately can prevent the other operand’s implementation from getting a chance."
        ],
        [
          "Can a tuple containing a list be used as a dictionary key?",
          "key = ([1], 2)",
          "Yes, because tuple itself is immutable|No, one member is unhashable|Yes if the list is currently empty",
          1,
          "Tuple hashing recursively requires hashes for its elements. The list has no hash, so hashing the tuple fails even though the outer tuple cannot replace its references.",
          "Immutable containers do not guarantee hashable members."
        ],
        [
          "What can happen if a field used by __hash__ changes after dictionary insertion?",
          "",
          "A lookup can fail|The dictionary always relocates the key automatically|Python freezes the key’s attributes",
          0,
          "A later lookup uses the new hash, while insertion used the old hash. The dictionary does not track changes to attributes used by custom hash implementations.",
          "Keep hash and equality state stable for the time the key is stored."
        ]
      ]
    ],
    [
      "Descriptors, attribute lookup and slots",
      "Descriptors are objects placed on a class that can intercept attribute reads, writes, or deletion.",
      [
        "For normal instance lookup, data descriptors take precedence over an instance dictionary. Ordinary instance attributes can shadow non-data descriptors.",
        "__getattr__ is a missing-attribute fallback. __slots__ can restrict which fields live on instances that have no inherited or declared __dict__."
      ],
      "Check for a data descriptor, then instance storage, then ordinary class or non-data attributes, then fallback.",
      [
        [
          "Where does __getattr__ normally run?",
          "",
          "Before every successful lookup|After normal access raises AttributeError|Only during class construction",
          1,
          "Python first attempts ordinary access. If that fails with AttributeError, __getattr__ can compute a fallback value.",
          "__getattribute__ is the hook invoked for ordinary instance attribute access generally."
        ],
        [
          "What prints?",
          "class C:\n    @property\n    def x(self): return 10\nc = C()\nc.__dict__[\"x\"] = 99\nprint(c.x)",
          "99|10|AttributeError",
          1,
          "The property is a data descriptor on C. When c.x is read, the property getter has higher priority than the manually inserted dictionary entry.",
          "For a non-data descriptor, an instance dictionary entry can take precedence."
        ],
        [
          "What happens?",
          "class Point:\n    __slots__ = (\"x\",)\np = Point()\np.y = 3",
          "Adds y to __dict__|AttributeError|Silently discards y",
          1,
          "This class has storage for x and no instance dictionary. y is unrecognized, so assignment fails.",
          "An inherited or explicit __dict__ can allow extra attributes even in a slotted hierarchy."
        ],
        [
          "What makes an ordinary Python function useful as a method when stored on a class?",
          "",
          "Its __get__ can bind a receiver|Its __set__ makes it a property|Its name starts with self",
          0,
          "The function is a non-data descriptor. When looked up on an instance, it can return a bound method combining the function and instance.",
          "self is a naming convention. Using another first parameter name does not prevent binding."
        ]
      ]
    ],
    [
      "Special methods and operator dispatch",
      "Dunder methods let objects participate in Python syntax. Operators and built-ins often look up special methods on the type.",
      [
        "__len__ supports len() and can provide truthiness when __bool__ is missing. __add__ and __radd__ participate in addition.",
        "When an operation is unsupported for a type, NotImplemented lets Python try other relevant implementations."
      ],
      "Separate x.attr() from implicit syntax such as len(x) or x + y. Trace which object and method receive each call.",
      [
        [
          "What prints?",
          "class C:\n    def __len__(self): return 0\nprint(bool(C()))",
          "True|False|TypeError",
          1,
          "C has no __bool__, so Python falls back to __len__. A length of zero makes the instance falsy.",
          "Objects default to truthy when neither truthiness hook applies."
        ],
        [
          "What happens?",
          "class C: pass\nc = C()\nc.__len__ = lambda: 4\nprint(len(c))",
          "Prints 4|TypeError|Prints 0",
          1,
          "The implicit len operation looks for the special method on the type. An attribute placed only on c does not make C support the length protocol.",
          "Calling c.__len__() explicitly would invoke the attached function and return 4."
        ],
        [
          "For unrelated operand types, what can returning NotImplemented from left.__add__(right) allow next?",
          "",
          "Trying right.__radd__(left)|Silently returning None|Retrying left.__add__ forever",
          0,
          "Python can try the right operand’s reflected method after the left side declines the operation. If neither side handles it, addition raises TypeError.",
          "Subtype priority can change which method is tried first, so the prompt specifies unrelated types."
        ],
        [
          "Which dunder is used by repr(obj)?",
          "",
          "__repr__|__str__ only|__format__ only",
          0,
          "repr asks for the official representation of the object, usually useful for debugging. str can use __str__ for a friendlier representation and falls back to repr behavior when appropriate.",
          "Both methods must return a string when called by those built-ins."
        ]
      ]
    ],
    [
      "Dataclasses, copying and immutability",
      "Dataclasses reduce boilerplate and generate methods from annotated fields. The defaults and options affect initialization, equality, and hashing.",
      [
        "Use field(default_factory=list) for a per-instance list. A frozen dataclass restricts rebinding fields but does not freeze nested objects.",
        "A shallow copy reuses references to children. A deep copy ordinarily traverses child objects and tracks visited objects."
      ],
      "Identify whether the example rebinds a field or mutates the object referenced by it.",
      [
        [
          "Which dataclass declaration gives each instance its own empty list?",
          "",
          "items: list = []|items: list = field(default_factory=list)|items: list = list()",
          1,
          "default_factory stores a callable and invokes it for each new default value. The direct list values in the other options are evaluated at class definition time and are rejected as mutable defaults in these dataclasses.",
          "Pass list as the factory, without calling list yourself there."
        ],
        [
          "Can list contents be changed inside a frozen dataclass?",
          "@dataclass(frozen=True)\nclass Team:\n    members: list[str]",
          "Yes, members.append can mutate the list|No, frozen recursively freezes members|Only by rebinding members",
          0,
          "Frozen blocks ordinary assignment to team.members. Calling append mutates the list object without assigning to the dataclass field.",
          "Use a tuple or another immutable representation for deeper immutability."
        ],
        [
          "Two ordinary dataclass instances have equal field values but different dataclass types. Will generated equality consider them equal by fields alone?",
          "",
          "Yes|No, generated equality checks matching instance types|Only when both are frozen",
          1,
          "The generated method checks for the same type before comparing its relevant fields as a tuple. For a different type it can return NotImplemented, allowing fallback machinery.",
          "Equal-looking fields do not by themselves make values of unrelated dataclass types equal."
        ],
        [
          "What is the intent of copy.deepcopy versus copy.copy for a nested list?",
          "",
          "Make independent copies of nested mutable contents|Keep all nested references unchanged|Copy only the first item",
          0,
          "A shallow copy copies the outer list and its child references. Deepcopy recursively copies child objects where appropriate, using memoization for repeated references or cycles.",
          "Some objects are treated as immutable or provide custom deepcopy behavior."
        ]
      ]
    ],
    [
      "Iterators, context managers and exceptions",
      "Protocols let your objects integrate with loops and with statements. Exception handling defines normal and exceptional exit paths.",
      [
        "An iterator implements __next__ and returns itself from __iter__. An iterable can return a new iterator on each iteration.",
        "A with statement uses __enter__ and __exit__. A truthy __exit__ result suppresses an exception from the with body."
      ],
      "Trace each protocol method in call order, including when execution stops or an exception is suppressed.",
      [
        [
          "What signals that a synchronous iterator is exhausted?",
          "",
          "Returning None|Raising StopIteration|Raising KeyError",
          1,
          "The loop repeatedly calls next on the iterator. StopIteration signals completion. A normal return of None is simply another yielded item.",
          "A generator return normally ends its iteration rather than yielding the return value as an item."
        ],
        [
          "What prints?",
          "items = iter([1, 2])\nprint(list(items), list(items))",
          "[1, 2] [1, 2]|[1, 2] []|[] []",
          1,
          "The first list conversion consumes both elements from the same iterator. The second conversion starts with that already exhausted iterator.",
          "Iterating the underlying list twice would create a fresh iterator each time."
        ],
        [
          "What does returning True from __exit__ do after a with body raises an exception?",
          "",
          "Suppresses that exception|Raises it twice|Skips __enter__",
          0,
          "Python calls __exit__ with the exception details. A truthy result tells Python to finish the with statement without propagating that body exception.",
          "Returning False or None leaves the exception active."
        ],
        [
          "When does a try statement’s else block run?",
          "",
          "When a catch handler runs|When the try suite completes normally without an exception or early exit|Whenever finally runs",
          1,
          "The else block belongs to the successful path after try. A caught exception goes through except instead. finally runs on exit from the construct regardless of those paths in normal control flow.",
          "An exception raised in else is not handled by the same try statement’s except handlers."
        ]
      ]
    ]
  ]
}

const metadata = {
  "java": [
    [
      "Java Language Specification: classes",
      "https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html"
    ],
    [
      "Java Language Specification: expressions",
      "https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html"
    ]
  ],
  "python": [
    [
      "Python data model",
      "https://docs.python.org/3.11/reference/datamodel.html"
    ],
    [
      "Descriptor guide",
      "https://docs.python.org/3.11/howto/descriptor.html"
    ]
  ]
}

function makeQuestion(row, language, lesson, position) {
  const [prompt, code, choices, correct, trace, trap] = row
  const options = choices.split('|')
  const shift = (lesson + position * 2) % options.length
  return {
    id: language + '-' + lesson + '-' + position,
    prompt,
    code,
    options: [...options.slice(shift), ...options.slice(0, shift)],
    answer: (correct - shift + options.length) % options.length,
    detail: { trace, trap },
  }
}

function makeCourse(language, name, version) {
  const lessons = topics[language].map(([title, intro, rules, strategy, rows], index) => {
    const questions = rows.map((row, position) => makeQuestion(row, language, index, position))
    return { title, intro, rules, strategy, practice: questions.slice(0, 2), mock: questions.slice(2) }
  })
  const exams = Array.from({ length: 3 }, (_, index) => ({
    name: ['Objects and dispatch', 'Contracts and collections', 'Mixed edge cases'][index],
    questions: lessons.slice(index * 4, index * 4 + 4).flatMap((lesson) => lesson.mock),
  }))
  exams.push({
    name: 'Advanced traps',
    questions: challengeRows[language].map((row, position) => makeQuestion(row, language, lessons.length, position)),
  })
  return { name, version, lessons, exams, links: metadata[language] }
}

export const oopCourses = {
  java: makeCourse('java', 'Java', 'Java 17'),
  python: makeCourse('python', 'Python', 'Python 3.11'),
}
