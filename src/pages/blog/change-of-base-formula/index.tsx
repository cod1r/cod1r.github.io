export default function ChangeOfBaseFormula() {
  return (
    <div>
      8:16 pm 30/08/2024
      <div className="container">
        <div className="post">
          <h1>Change of Base Formula</h1>
          <h3>
            Have you ever wanted to take the logarithm of some value but with a
            base that is different from 2 or 10?
          </h3>
          <article>
            Let's just say you have that base (call this base <i>b</i>) raised
            to some power <i>p</i>, equal to the value you wanted to take the
            logarithm of, <i>V</i>.
            <div
              dangerouslySetInnerHTML={{
                __html:
                  "<math><msup><mi>b</mi><mi>p</mi></msup><mo>=</mo><mi>V</mi></math>",
              }}
            ></div>
            First let's just take the log of both sides with base <i>b</i>
            <div
              dangerouslySetInnerHTML={{
                __html: `
                      <math>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                <msup>
                  <mi>b</mi>
                  <mi>p</mi>
                </msup><mo>=</mo>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                <mi>V</mi>
            </math>
            `,
              }}
            ></div>
            Apply the{" "}
            <a href="http://web.archive.org/web/20240831014115/https://en.wikipedia.org/wiki/Logarithm#Logarithmic_identities">
              Logarithm Power Rule
            </a>
            <div
              dangerouslySetInnerHTML={{
                __html: `
                        <math>
                <mi>p</mi>
                <mo>&middot;</mo>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                b<mo>=</mo>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                <mi>V</mi>
            </math>`,
              }}
            ></div>
            The logarithm with base <i>b</i> of <i>b</i> is just 1.
            <div
              dangerouslySetInnerHTML={{
                __html: `
                      <math>
                <mi>p</mi>
                <mo>=</mo>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                <mi>V</mi>
            </math>
            `,
              }}
            ></div>
            Now let's just take the logarithm of both sides of the first
            equation with a base of 10.
            <div
              dangerouslySetInnerHTML={{
                __html: `
                        <math>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                <msup>
                  <mi>b</mi>
                  <mi>p</mi>
                </msup><mo>=</mo>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                <mi>V</mi>
            </math>
            `,
              }}
            ></div>
            Apply the{" "}
            <a href="http://web.archive.org/web/20240831014115/https://en.wikipedia.org/wiki/Logarithm#Logarithmic_identities">
              Logarithm Power Rule
            </a>
            <div
              dangerouslySetInnerHTML={{
                __html: `
                        <math>
                <mi>p</mi>
                <mo>&middot;</mo>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                b<mo>=</mo>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                <mi>V</mi>
            </math>
            `,
              }}
            ></div>
            Now just divide
            <div
              dangerouslySetInnerHTML={{
                __html: `
                        <math>
                <mi>p</mi>
                <mo>=</mo>
                <mfrac>
                <mrow>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                <mi>V</mi>
                </mrow>
                <mrow>
<msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                b
                </mrow>
                </mfrac>
            </math>
            `,
              }}
            ></div>
            Replace <i>p</i> with the logarithm with base <i>b</i> of <i>V</i>
            <div
              dangerouslySetInnerHTML={{
                __html: `
                        <math>
                <msub>
                  <mi>log</mi><mn>b</mn>
                </msub>
                <mi>V</mi>
                <mo>=</mo>
                <mfrac>
                <mrow>
                <msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                <mi>V</mi>
                </mrow>
                <mrow>
<msub>
                  <mi>log</mi><mn>10</mn>
                </msub>
                b
                </mrow>
                </mfrac>
            </math>`,
              }}
            ></div>
            The key ideas here are knowing that if you apply something to both
            sides of an equation, they remain equal; And the{" "}
            <a href="http://web.archive.org/web/20240831014115/https://en.wikipedia.org/wiki/Logarithm#Logarithmic_identities">
              Logarithm Power Rule
            </a>
            .
          </article>
        </div>
      </div>
    </div>
  );
}
