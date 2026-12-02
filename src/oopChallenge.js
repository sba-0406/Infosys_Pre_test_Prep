export const challengeRows = {
  "java": [
    [
      "Which overload wins for f(1, 2)?",
      "static void f(Integer a, Integer b) {}\nstatic void f(int... values) {}",
      "f(Integer, Integer)|f(int...)|Compile-time ambiguity",
      0,
      "Fixed-arity invocation with boxing succeeds in the loose phase. Invoking f(int...) with two separate int arguments requires the later variable-arity phase. The earlier match wins.",
      "A varargs method can sometimes compete as fixed-arity when the argument is already a compatible array."
    ],
    [
      "Which override is allowed?",
      "class A { Number get() { return 1; } }\n// In B extends A, choose the replacement.",
      "Integer get()|Object get()|int get()",
      0,
      "The original result is a reference of type Number. Integer is a subtype and can replace Number as a covariant return. Object is wider and int is a primitive.",
      "Returning an Integer value from the original Number return type would also be legal. This question concerns the declaration."
    ],
    [
      "What prints?",
      "class A {\n  static String tag() { return \"A\"; }\n}\n// A a = null; System.out.print(a.tag());",
      "A|NullPointerException|Compile-time error",
      0,
      "The method is static and selected from the declared type A. The variable expression is evaluated, but no receiver instance is dereferenced for the call.",
      "An instance method invoked on a null reference would throw. Write A.tag() for clarity."
    ],
    [
      "Can this catch sequence compile?",
      "try { throw new java.io.IOException(); }\ncatch (Exception e) { }\ncatch (java.io.IOException e) { }",
      "Yes, the narrower catch runs first|No, IOException is already caught by Exception|Yes, both handlers run",
      1,
      "Handlers are checked in source order. Exception already covers its subtype IOException, so the compiler rejects the later handler as unreachable.",
      "Place a specific catch before a broader catch when you need different handling."
    ],
    [
      "What prints?",
      "String a = \"ab\";\nString b = \"a\" + \"b\";\nString part = \"a\";\nString c = part + \"b\";\nSystem.out.print((a == b) + \" \" + (a == c));",
      "true false|true true|false false",
      0,
      "The literal concatenation is a compile-time constant and shares the interned string with a. part is not a constant variable, so the runtime concatenation produces a different String object.",
      "Use equals for actual string text. Making part a final constant changes this example."
    ],
    [
      "Which claim about synchronized instance and static methods is correct?",
      "",
      "An instance method locks its receiver and a static method locks the declaring class object|Both always lock the receiver|Both use one global VM lock",
      0,
      "The synchronized instance method acquires the monitor of its this object. The synchronized static method has no this and acquires the Class object’s monitor.",
      "Two different instances can have different instance locks. Compare the actual object being locked."
    ],
    [
      "What happens when a subclass tries to override an inherited final method with the same signature?",
      "",
      "A compile-time error|Runtime dispatch calls the subclass anyway|The subclass method is absent only at runtime",
      0,
      "The final modifier on the inherited method prohibits an override. The compiler checks the declaration even if nobody calls it.",
      "An overload with different parameters is a separate signature."
    ],
    [
      "How can enum equality be checked safely for a known constant A?",
      "",
      "Use value == Kind.A|Compare ordinal numbers across enum types|Construct new Kind(\"A\")",
      0,
      "An enum constant denotes its one instance for that enum type. Identity comparison works, and == also handles a null variable without dereferencing it.",
      "Ordinal positions can change when constants are reordered and do not express identity across types."
    ]
  ],
  "python": [
    [
      "What prints?",
      "a = ([],)\ntry:\n    a[0] += [1]\nexcept TypeError:\n    print(a)",
      "([],)|([1],)|Nothing",
      1,
      "The list’s in-place addition runs first and mutates it. Then augmented assignment tries to write the resulting reference back to the tuple slot, which fails. The earlier mutation remains.",
      "An exception does not undo side effects that already happened."
    ],
    [
      "Does a bare class variable name resolve inside an ordinary method as a class attribute?",
      "class C:\n    count = 5\n    def read(self):\n        return count\n# No global count is defined.",
      "Yes, returns 5|No, raises NameError|Yes, returns C",
      1,
      "A method has its own function scope. The class namespace is not a lexical enclosing scope for ordinary method variable lookup. Use self.count or type(self).count to request attribute lookup.",
      "A free global name of the same spelling would be a different variable."
    ],
    [
      "What prints?",
      "class A:\n    n = []\na = A()\na.n += [1]\nprint(A.n, a.n is A.n)",
      "[] False|[1] True|[1] False",
      1,
      "The initial lookup finds the class list. In-place addition mutates that same list and returns it. Assignment also binds a.n to the list the class still holds.",
      "Contrast n = 0, where arithmetic produces a new int and leaves the class value alone."
    ],
    [
      "What prints?",
      "class A:\n    x = 1\nclass B(A):\n    x = 2\nb = B()\nb.x = 3\ndel b.x\nprint(b.x)",
      "1|2|AttributeError",
      1,
      "Deleting b.x removes its instance attribute. On the next read, lookup reaches B.x before A.x.",
      "Deleting an instance attribute does not delete the inherited value."
    ],
    [
      "What happens?",
      "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Box:\n    items: list\nhash(Box([]))",
      "Returns a valid hash|Raises TypeError|Hashes only the class name",
      1,
      "The generated hash includes the items field. Hashing that list raises TypeError. The frozen declaration did not make every field hashable.",
      "Use hashable field values or design the equality and hash contract explicitly."
    ],
    [
      "What prints when this property getter raises AttributeError?",
      "class C:\n    @property\n    def value(self):\n        raise AttributeError(\"missing\")\n    def __getattr__(self, name):\n        return \"fallback\"\nprint(C().value)",
      "Prints fallback|The property always bypasses __getattr__|Prints missing",
      0,
      "Attribute access runs the property getter. Because it raises AttributeError, normal access can continue to the __getattr__ fallback. It returns fallback.",
      "Careless AttributeError inside a getter can mask a bug by triggering fallback."
    ],
    [
      "Which method receives the subclass when you inherit a classmethod and call it using super() from a subclass classmethod?",
      "",
      "The inherited method normally still receives the subclass as cls|The inherited method receives its defining class unconditionally|No receiver is passed",
      0,
      "super() changes where lookup begins, but descriptor binding uses the original receiver context. A classmethod obtained this way remains bound to the subclass in this scenario.",
      "Accessing Base.method directly would bind Base instead."
    ],
    [
      "What happens if __bool__ returns the integer 1?",
      "class C:\n    def __bool__(self): return 1\nprint(bool(C()))",
      "True|False|TypeError",
      2,
      "Python requires __bool__ to return an actual bool. The integer 1 is truthy on its own, but it is an invalid return from this special method.",
      "__len__ is a different protocol and can return a nonnegative integer."
    ]
  ]
}
