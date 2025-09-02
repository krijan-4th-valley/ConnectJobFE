import Head from "next/head";
import React from "react";

const MetaTag = (props) => {
  const { title, content, keyData, script } = props;
  return (
    <>
      <Head>
        {/* --------title------------- */}
        <title>{title} </title>
        <meta name="description" content={content} key={keyData} />
        {/* facebook */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={content} />
      
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={content} />
       
        {script && (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                window.hfAccountId = "1b2b5c1a-ed5b-446c-ab58-a44be92aced7";
                window.hfDomain = "https://api.herefish.com";          
                (function() {
                  var hf = document.createElement('script'); hf.type = 'text/javascript'; hf.async = true;
                  hf.src = window.hfDomain + '/scripts/hf.js';
                  var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(hf, s);
                  })();`,
            }}
          />
        )}
      </Head>
    </>
  );
};

export default MetaTag;