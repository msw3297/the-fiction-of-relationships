export const portableTextComponents = {
  block: {
    h1: ({children}: any) => <h1 className="font-arimo text-2xl text-(--main-text-color)">{children}</h1>,
    h2: ({children}: any) => <h2 className="font-arimo text-xl text-(--main-text-color)">{children}</h2>,
    normal: ({children}: any) => <p className="font-alegreya text-(--main-text-color)">{children}</p>
  },  
  marks: {

  }
};