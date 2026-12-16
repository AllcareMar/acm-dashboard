import { useState, useMemo, useEffect, useRef } from "react";
import * as d3 from "d3";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, ComposedChart, Line } from "recharts";

const UHC_BLUE="#002677", UHC_GOLD="#f5a800", ENROLL="#0ea5e9", ELIGIBLE="#10b981";
const LOGO="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAK0AAAA8CAYAAAAUlTqlAAAosUlEQVR42u19eZhcRb32+9Y5p7une2Z6lsxMZkkGJkMSwioJJCRgiLhv1y1R9Kqfy0VcAHcBlQQVvO6ouIALV1FRolx3RfGGqGTBRGQLkEwCgZlMFshs3T29nKr3+6O7k04yycwg916vz9Tz9DM9fc6p+lXVW7+96gBTZar8Hyv8n25Qh7VJQFPTMFX+IUBbAmf5AwJ2nHtN+V8Cbmpqpsr/GGhVBB8PB6kAD/Vd1elcGE+40AcpmDCPWDjKJ58cGaMebwrAU+W/FbQCvEqgqrp1WoGcbRw6PJlaa1zgABhHCxSRaFTRPpWXMYO+c4/uztitrdiTruTYU+CdKk8baAWYMqAeQ0dVa8ItJsyJAAhhFMb5cGgS2SphGogkpACAQGQpDhpor4XpN8CTMPKcEDdiysHeHcn0by6DdxXAq6bAOwXav1dnJeDU1FSdz/gvocxxkAaMYVTCmQTmC6gXkSawW8BeBw0bIAvAQIiJaDDgdEHNBH0AfSA2yOI+a1yEMgmP2hSkd90+FkefKlOgnTR3LVS1vcRB80E+4hlzHKUVEpsB3S1ivRMf9YicJ/kWDADQQQYCDQCQIeBCkNY5JEjNJXkugFkk75bcTwqOIalmAr+MZnbdrYPG3ZTnYQq0E9ddFe+cnkPhrYT2ePRigN5NIOaAHzjgHgpxQ1R54jCg3Xlot3Vuf1VgUgiyBaiOyKej8CI1hbxtDny2WbDFSREjDQAwBM8X+S+ENofgNyjXCiEdjO66noCrXDxTZQq0xwRsPta2mB5faJ3bFBjvLQCWAfp8weFeQ3QbMu0cNgaj3r3Ezuyk2qhpawytFgjmGSAyzqE3IF4JcjmgL4ZwdxuYeb7865jZuXtKXZgC7biAzVa1vsyQJxlqB+B9heBdTuEXLHCaIUYDi58x2//YYa6r0leoUqRXBBrK/txDXFyq6jizQPd8QbuNsJfG+xLAPaELr/YMF/l0NzG1e8sUcKdAe0RZA/jLgDCXaFshoMMHraG5NnTuMie7zTPeMxz4o2i69/4KoD5lH2vJ14sDenO8/UWOWGRpb4/IvxjAs0Knt9LoTIA3R9N9906pClOgPYLDFqraXirDWU6oihpzdV721Q5q8QBF0v3XVYDVPV0GUmWgQomW5hD+xdbprsCYxSDeX7B6DY0WuNB8qyrX2zMF3CnQHvAS5Ks6zgT1HBCZgOYLORu+zJAnU3ogGO3/aQlcmhhYb/GwtKnY7to7HHCVm+jCAYBsvP1DPrUTNLMJfLRg7atouCjiB5/C0M7hidMxVf7pQFv2w45UT2+MyrsUcA9G6H8vL3sBxS5L95eqdP/vBfgEwkm095QAVekXzifa3yNolyHPoXhB6NybDXFKJLPr6v9b+q1K48+pRTaJYo51jYCLOO+txrm/eDDfyDn7UQKNlHlg8oCVAaBk159eUTf7vhvqT7j7q42zN80tMUYzAbSr5ObyI+m+L1DsCh1/BegBn+Y9BujNVrW/ioCtMP4mCaDKz7HumUgdxyhL1/jFe6jiZ6UBdAyaV5qJ0VX+3OKNXd/h902A1gn1b9z6+PT14SictqwWFBJtz3YyxxF6DQEf0ufloSOS2vXVSQKWANDRsT6WigWPAvRpIg2yqVsHty9+JZbf4mH1CjsJrusBUD7RdrWl+21E3m1O+rgDYOXdGB99vL8M9H9kjtE6vy+OXf3o71+QOThOTyfXfbrr+9+SRof2gUc3gFpjhTjfA5phA31R0HMdeF403feRSaoERc6ydlmY7Fr/JuMnvu0PPFSTr5vxXMPqnyDMdQ7sWPB4iTg3QdCSgDKxthnG4M2EdhmarzvoAsK0RNK9X564miAD0DWcsP5EB//bYNQ4O3rl8PaFtxUX03IBdHXHrz8VQdX1cNlsiMiKVM8Z+w4MaGnR1Xavu8gL2t/o8v0bh7Yvene57gpuQ2CV6rs3fQDwXiIVEoBIRlJOhe8ObV/4jYOTVPzbcurfEtn06I+M39Ds7JM3D/Us/kKJLgdQ9V2/T8rU/Bg0nhSOAp4MI86p8J9DPWfdWKYhOfNP9Yz4PwZ8CIVciSRnGKmGzV08sGPxfYfRe8j41JywfqFR5HPGRJxs+pbB7Yuuw/xNATYvKFTPvnOu54LrjammNLJ6cNvCL1fSmDzl3npm0rfQr0u6cOibQ9sX3VC8/oCAq1yi685mn2Y16YVCmC32IXCAvXlg25k3Hw5ccxSjx+WqzQsMzaOCu9wCV1vgNBl9t3Tb5Cz0tXc4ACDNh51L/WzfvhWpoW2LfiaXHXDMfgiAsPQOM9HqCEiAF8/uetwnHpQxAw7aJPEVgJitaZtdUiXGF32ldp3FKyEdD5drMtSbAQB7mwisZnFc1CyXOwPAaR7DmuLDq3jwPoAycxU+uYjEaWMYoAa4ytV1b/i0GKx0yNeBph30pkuFBBlcV9u98aLiIpAHrDYAkE2lF5E8X3ZIhHkHABTBUGzbt7VVAM6gFADBSYQ53bnCTNL/SnLWhgvLIDRBtFrCKZL1gWAeZE6DzGk0yaVUML1I4+oxxqv4mwHaobBTLhcCeHNR3BeL77xXA2qQ0o2QTqkYk+I96dR5IhbLpj1A5T4cAKHvBdUAThcUgMEpoDnNKZwpmG/Xn7DhgoNjcnSd1gmdMePU5eS6KETldJdxyMZGdm0tg3oS7N0DrlKya8Oz6NfN8hi9PDlr/XmJ4zdMk8KryfhbG7o31GLtMjsZ/aqsu3rpXT8xTicCupbEcgmDRji/ZPCNvxDW7lNJgz8HsrukQi+AM4CidACWl20lQXYvpH1Hp0k5uOwTklJHirgVtqF7Q63AFXCZrRTjoj4D4isCYlJ2g5G7EBCxGg7zu4q0G3O+hCeh8HFBrcnZG44vcp2TiotJWUJuj2Q7AN4PuF+CrkEu1wPg9YdR2A+ok+IfCHyScp+VG3lbjvl7iteXH3VeKZMnXE7KVwGorZ/1whOxeUEBWOMLWAjJQWEEcCMVDIGlsT2f4l4h3wviuHjnxunFxXQSK+ZzN6EZFDdT+g2kRinfI4c3FUG+emxDrKTLKkyEiwQ8AeD1JG4wBifk6d9a4lyT9YMKgECtcuHAvfu3zX8QwNd9D5cMRWu+THoRS/e2EredtAFFwFrormJftInEMogRVU9vKgF7HMNphU12rqmDcIKABGmaATXWnVB1EgBg/uaDY0T6APxjkkP6KOUCHSxFrlhwaiGQE83xovvE0LazPju47cxPwOjbxp/2TBHT0L0tAlDYPN+WSFxMIAuaUwjm4fCsIl1dpXyjmAAagREh+6XBnoUXQbqRQCsoUzT6DiDPA+CZMPzG4PZF1w3uOPuLA9uecUN6x5K943ox5AwIEaYZEB31HECs7YqfDmgmgVoIHuQd7Pva8ywgUjwTREhwLkEFAc6t7EOZ4QrwrLKfHuw560JSt1BsKdF8yIIyYxlmok50VELgdEtuApGtzjzWX/IoTEKxlwGo6tmb5hq/4VwRH6g57q45xm+cQ/DN2HJyXi59IxF8oKj3nmcxidByGZSxTP0aia0Eb4bwAkmDOWcWju8hKYpg+fGFgJIo6ukGgpNK4Bjaa/AUVtLRh0SGUmho92DpGh/z7o84jzeKOE/WvRI93y+U9ftpcze1AugWlJKUgDAE6VmHVpetaC2Y1tm5JkZhP0g3JiVkYH3v+clZG5bVdW9Zmui6s3miXgSJBVGNRYjgXIDyjHs2gaigJoB5levZ12QAqnbW+lkgOiVkBMYkpViUhMBobIw2I03oXBODtP9o02eOAEFtRwMEQ3ExgI10qpXTBj0VH+vy4jOezX1EduSJ4Z5Fv/O8wjVy6f2g11LX/efXGYOP0iSbanvjrwAoLF0zWW5riC150vSL6Cuxi2ZjMKOC0x9Fny3ponRLRfogNkH6VYnnnFMcw5n/Lda3ZDysXRZiyxY78tDCJwcfmr12+JElfykFWwwAFMJwCaAaErsBfBOQQJyKefdHsHn+GIawnti5c1lWxrRAOnK+BN9IfwHNqwldB9pf++RLi+M+vpQj4QMcAjgioLu6+49NEheUpO8QCMMyt07vK0kCnishDugxyH0XhEA3H5DBlpPG6sM+7FyWFVHSsx2PCtpyvL+Qd3MljBrgTEJrSdZGMvX3l0A9CdVgpcFquuruvzYZU30BlP1Ycuaf6ulPewVs6r1yhR9B0X/fv21xnwuf+DOBlZVG2ySKA4AIw7vhVCNqM8AFAKjkzPpj0lw2EIGFEDw6bBN5J0CCOrlp3v3V2HJS4b/dqzN/U9A458GalpbbEofogtBSEB6AYYC/AEgKrclc6pRDRDlBEJYwl9bN2vgtAm8U1A+ARb38kMFKEjACCgCGDJGZmPSQBEQB9Ip4iFTMU/BOADME7iO4XkIClAOAzgOP8dwSmJ8w8H4NgQBnVM9eN3sMTwU8eh+s677rRsC8QtSeg+roajMWpy1aiR5mUIgIrBP4mBFTxJb8hIyaQ7jYeQaAPGUvFqTBjsLX6PMKuVxhcEb4fWd4rQkaOxq6Nyxyhu/3gmnz6rvWLQFWqehYnrgnAQCQauhxVBzgZgOcLKdcoVDoqlyQR+qzV7n6WXfNkDCLwEZ5/gsB72IAf5VYnc+mzhpLz3PW94qi/ST/EJ2xkqyla3zMe6B0ve2I/tAwxNI1PpY2MTkYvsjKPJStTv6hs3NNrAg0GQKLIPwVYBdpPi3o8RJHO/8g94sJQkDxLjKYA/J0SFtoqjog3HgYVSHI2YD9Ijy+XAyWROLxnwE6AtxHtQGkEMJmiRbgv4FogHAfoMcIRcvcfefOfQXMuz8iYgGkTSBOFnk1wO0CsoHzlx0KV3oUNoLmNIAnEe5hw2gHyW8VpfbyMdUDAYAVax3RQmgIZCig7yk5hNeeZ9G5JmZM7BK59A1Ye4eDX/Mu2JHvYO2ycGTb2RtdYe9DFu7zI9vO3mjDJ3eKWvVUnOFFj8aWvJHJUXgcVANgDMHWo2qZZXHI8FwAHog6CnMId4qAdoI5GCwbQ0Y6k/CfKIr2FXmsXRaieZ8O9SErV7x+cvE63lYoPhoRCCsgcFbtWLssLIFloexwNaC6VCwIAKDhhA1zJEwH6QHBcYA9A8DxItKQzj1EpyWtoJMI9AOhRM0WcuuGtp/9jSMWlRAiLNw/tHXRI0Nb5z6y597T0xMfczoCVQZmHQmfRB+EJMj/AmGL7vNyWWFrs+lTITSAiADB8YB9BojjIKUdtPRgH/Ik5ACeRJrHgYKRMEfK/3Zg26Kbiz5dHvC5+xUcy20CAkoeDdop9Eku8Gn6Ju2bXXqHh7XLwmSw/gKY6mRozapk9/PeZExNDF56VbJr3QfomQ2Q/YDnt/6ivmvTTOvyV5hg2vdrZ63rHt6+ePvYju5xzb4BCDEAjkS1A+vG1y24CBAE5CX3OgAy1EWQFkI87fAJF1yMo/mL67s37i3uGLLDgzuCW4GymFVWYHd998a3Aw5gjXM23TO0Y+EfPGmfgIDAdtH/aLJ7Qw3pV0n2dVThYdB4Tz68JF1iHosBBwiNMvZCyaYM/edBeI3glOxcUze0c9kg4gmgkM+TaAgLI//PeMESgO8j3PSauRsbR9aetb+Cl1hAIfzoa5OzNs4R4RF+ziL9y1TPM/eNF0GjXF5ANIjG7y3kUgNC2EN4MxRxf0CeSwmXPyQIYNwSSQJYC+BNDsxReBnBf4HU1dGxrqq3d/Fo6faCgFrakeVCZDng3iK4zsY5f655cvWSVCVth4jN+cmZ1aV4eJMD9gImyDjsnzSjLXoBQJmPKHziv9I7Tt9LBB+zhd0b929b3EdjLpNzHxrsWfJL2cEhx9w1wzsW/0AukzHA5QBUMuImVMoePE/YD1AUU3RIelLkmDTO3xQAOI+MtAj4+fD2hb8d3r7wNjp8A2AziYV1x93ZWZxv3we8JMBewV0kuCsBXAUGN1XtydeXprUGDAolDfAqAR8W3Jdg3McBYGDHgiGQt4LRbsANEd5lgt5OsB+m6oyiOGdJz9bzDGMtJO4d2nbWrcM95/zO9/3PAoqSkROMF1sMAC4MPYD1QpD0fL/ZI79ZFJrRE71Q7zpU99V0kn2CXkLoagOs8rzktyM2dtrheuNYLi/RbwZM474tJ6cErDd+08tE7hjesng/oGkwsfqS3lsW+c8lYy0U7xrsmf+L4Z5FvxOCzwuqFv0TUzGcVazaMwAaQdbLRBpD574GMkJETwut/9bDDUVTkUGFTF5VICShhuQQIROPRVKTi+PLA4hk18bzTdDUJeADdd3rlpqgrQ3Sh+u71i2hV99ARp6f6Ppbs7OZa4xf/7qWU/+WkMt8lqb6DTVzNzZiNV1l1OXYTooibXIcgWRApBxRY0FvbA9CcdU2prJNFDNgcL8hf1PUpW/xwojZKHAdTVW/9dRW7L/dZ4zfAzBH2AcBbAF4L1S4PQBGi7W6hw3juynuBnUfpC0kNxC4s0iovMGe33wQtJ8mo1nIPUnnRsCAcIVLB7cvuu5AApFAeLUPOOEnwC0e5t0feeKh+btF/Nr4DQ87oBkAwqzLgHzYmKqHaDiwv2fRMImvGy+5TdKcsn1gc2Ea4DbBIxE+DOp+wD3g3PAGB6/kp10+xhwXf7PG2228xCPFfgNG+jFNfLvgbgJAOG433rQHSfQU80zWVUFw9KofAHkrcIuH+ZuC4e1nPELgd8ar7xG8ZgCIRoKUiK3GxB6Ws6n0I2fvodyNxqvbSunkSkZ40C97IJY/vdMz3nMBvAHAvRTuDUbdTUR/ZlJCGnTJWev+RHitg9sXdtfNWr8RjHQN9sxvSs668zaaqjMB1simvjZkww/WR5syzg59LBJNfjYMzYjc4MrBnsUfK+csjOunAMxVgFOi/dS8cDqIi4ywWcB9kUzfDeX+/aOlgiRPubceQ8DQY6cOPH0JLv8wSTJPOQ11vD6YcSJZkyy3eADV0L1hnuc3nSPay5Mn3NVlgrazhNHP1Mzd2OgFLc+Vy3wIbvQm4zdchGk1VnbwP2iq379vy8kp5wZuAaLvRvfWaDmiMl6rq0p/8xUn1rhJbdo8wrle/p8TCBtwghNYybw8ABi679SBImDFkoTSOHThGHRV5OYeK0XwKdE/RjtHpCIeTpf+/j6MTdshoK1iUGBxwvKiYiCE+qpg4sGE5QAgK3uFsyOpoZ7Fq+Hyn5BLKRav/ooJw/fKZe1QWLgJHq+lSQR1A7m3G5P4qPFqE3Xdf/5XMLjc+PX1de6J10zU6X1QZWOkNCJRADmVBm7VuBNTzms9JJFMYyxcPcXFrcNyUOyhE0oBtBOgC8egS8d+7u+if4x2ym0caEdj1/X39GFs2kylvjoU4SgEghw2QlJwLpPNV1fqveMFExJdf2s2Xs0FcKOfbujeUGv8xgtkB366Z2jAklVXyA79FDv3FQa3LnrAFXZthomt3L/tGX220P9nIXrN0LazdrhwzyYY7yNF5/jEgw00qgHpICRApADZiYC2sm/lmTj8+1jXx7t/rOcPvcZD4v3jtX2sNjSOH/1YfZloOxOpayLtjtf2eHg7pKPJocdGAJHQXoEtAAu+UeNkggk+MxcDnknats84Zy8BYgUH80HsXJb1TPPcwe1LXgWssACtk7vI+HX19SdseJFM8D4vaJ1R37VuiYQPGH96d3L2xmcBV+nYWf0VIo6oB0RQ1QQGQeYnFaA4qBfo8O+VCUUTvb/8/1iTwzH2sh2rroP+6LHbGC9aeaz2xqJxrHaOdm2scQGAWyroVTEKx6O0bQ4H87FsEHNYw6FIC6GPVBuoghPbxtd/i8GEjo51VcbELnZ28AepWF8AL/ZxaCQwwKfqutffYsOdlyW7N9xcN2vDj+tmrV9t6F8mFegcrh/etmCTK/Q/6ojPDW0/+w4X7uuHDVcdXeyM4XN1aIBQBcCDkDZOQ+PLu87YSKKl+cD/9V1JAQEADNW0NT6GjqpKX7bindOF1nj5t360JFTflQQAtbQk9jU21pQBNlzdOq0USh4DgN1R1XY0HE7L/vr6Yl1oSSg5s/6I3JBkZ91Iorml/Ntw9fQmxTunq6qjfSu6o8fq5+AR7XVHFZ/Zqpq2xkrwlvuuUt8FUDVtjSr59Ydq2hrV1FRdoYi6kURLc3kcys+sKCXhq7p1Gku7tA9IkoaG2mKd8yLlBVcGKwEpPrNVmBcZj9MSADxq2Ar7JCYh4wdwbRMKJoAaieG19JJJ5/yroFg7Eb1JNnOjaHyBUcGbBiEhIhAZEeXLDv4HTGRNsvNvtULhE17QtjA5e8PxUnalF7ScUz9r40nFxXf00G4x22tehHRREDMg7hecFbXraHpbeQLC6vDFEXlb1dBdCwCFXPaP+XjbZwEgZrFxekJvK94/L5JNtH0Hxj5aSPDr5Xoaq/yv5HO5XwFAIeV9NZmJ/QAAMlUdZySc6bGh3RMm2v9YmnQK8wMAyMUzHwpDt00oTj4AFBLhhTX5+IMAUIj77yoUwrVlhiLAK8TbPu9Cuyeq4I8CuBXd0Zjz/gSGj8Og97jq7KLygjm8n/lE4cpEqIceQ0dVGTiFRPrfQG2zjr1hov23pUXEUt9X5+LumwKYq25/ZWjZg+rWOgCIO/wqn4l8ujyw+XjblXFEHs3ns7cJ8MqcdzQ+/flhomNrKHNvmGj/qZKddeX689noT+DYaxPDfdmqtpeWp3IwObM+H2+/3Rk9UogPfqCyD0cN4zqrXkPlCQ0SmhmSNSXEu2MHE0TKXOEKezaNPLJwqy1kIlbZqxz9q1HQpQyDS2jtu2jtxQztJcWPu1Q0H5eqVzmmW2Lx+A+dHcjAhtcMbf/9t5xL5xwKHy4FG46tj1anuiVmCM0X8AANoxnfe2S8RB8nFwnIJMJseWCqDPmm4iJgQIc6AMhVD72UwHJIZwV0n7ylDAy6BkFF7iokRdUBQOCFVY5IWuEtAM8IHS8pctshU0pNO9s3fkOhKnpiBTmeb/zWfHXHM0GXEdFUpj+faLsa5DsN9bqC+K8AcAIiEjUzBD4FmpOCSObuMaKXrjRQZ/vGNM1I6ISDKohpLsCNFKAXCzg7H+rrB8eKdxN8HgEZ4cWOGGSq/4lSP2soNABAtrp1rshVBvYlEC46EJmNz2z16f0KxPdCj88UcHIhDG88UD/NLCfcKOG3JL9R2sLl4oXwYkDHh84ttLbww1J9dkzQlisLIt6DJGMO3ATwmb40lI8PnHyMxBMPIGq7NzzbBNO7JO+ymuM3zmZQf49noj2eqeoxseQjjFY9ymjDYZ/GR42p3u55rsfzo/cWAwTpLxl/2msa5zwnATdynfHqXj1t5qZWrF5xtGCDKbq77BnGcFjiAkJ/AaC64d794xkoHjyGgEBTDFCQgz69mlzVwIsE7XamtMotrQcT2281wNTuB5ej2y/eb6wHDpdGMQ+wuP8qpHVQLprpu8lBWwV0FO/pKRS5HeeVxu+MirHMl1bSO+EYEkWdvBj65Tud8C6m+n6cGO39CwE9irQhUICDLdh8HPs9V6l/qnwUK5qqScwpjtPB9mwxZyGsSu/6g5wuI/EqldQbA/4uIBtV35WEdAaE31QMm3VQoZSLoQjIrORHM7v+BnQGBJSHfbGEJ/1U78eqhnt7IPcOQS8qqxUAvIL4+5D2u4ZoBrq9Ulg9JEzyvkzflqrcvu0aI4fbHKE4D/fuB+EM3Z0CFslwhIYLSw/yaG4QSle6cN+eoR0L/2BMuBKQrEs913H4eOUGjlNu4DiHweOdhrqce2KWcyOzrH2iO8yl5soNPhM0LptOfcgo9u+AQRjigy5irgEjphBkLwGgkrF3JLPEvIikVqkIDAF7ncPjE/NDijzUQPBDuZ00/DcJcTgXAkB0tPdnAr6X9MyOdFX7IqInd5CVKVTZtqDCEiexBjC2uv2HhJoC8NoyiBri9kRI1QWF20EsrRjJeGjtk4DmgVx2YNtOfOY0QT6Au1TM8A8AII6ML2HUN7zSGO8viEdmVTKX1eV006rIyRCiodwOkksrjICyv80jzSMBCKQj9QAwauzmEC6Xz2VfLrBN4u8rFDLPsMjkYiO7Hs5JV8RM8NtcouN15QMHDTFD1I6SamN8jzsJ5rPDZlop03EwoC4NYL7ogI8TPTkB/pMZdy2Jracn2h/JxFpn4jBD7QjQlsOhFB+UmCK0G9J8J1Sl4p3TccRmwWIwob7rrpM9v/kcIndVR8e6KuMllzub+tVwz9m/ZwEvhR97JzzzDoZ4B63eTudfROcuNKh+G317/uC2RX+Cy36NJvG+gR0LhlTY+1OamkuHtyze78J9v6BJvKPl1L8lDg82lK3pbHxgGak+QReQ+BXJZNS4jRNL9GGxQrnyBsY65+x3CDb7xpsnY0rG3FITpHvfIODmCPHLA0aUim61MmIP7ACW8wA4A/NqJ/yE6d77gM5oMffXW0Kg14FfFrG4Ykzjjq5HxC8CY14BIg0ACJAF4FljkyVRSQBohu9I1FnYSzzfr0em78FKqbn8gFdF54rYYaWvQTrnYMIaPZSOnbKyMUAcDpgGgNpU/xMSNxnyclCFqCnceQijUlE9EuZFYpm+TxacvdwDvpdLtJ9aHBamJCTKtOQdoxJQCEyqZLpnYHiuFZoi6b6VArgaUDv6M1668ByAj/me+c+xHACH71xwAuin/Q0Emhxwk8QLPWFrRIWX8/DNgstL08PC5XKZsLbQfmMqZj5hghmBR3N1Q/eGeSbS8kWo8CaRrxdR8dEbgMLrDbxLq7v/2FRw5lNkNF7Xve51nh+73It01iRnbXi/UfTDxm+qHU1l/3WsYMMawCd4VkkazpewBlSeqd37yqAeC6p3HBCRygMKR1zolfKpfdB7DMD3PBodTJLu8wAgSPe+wScbc6EWlcYsdzAFUnMEFkq8KOKAfXm5qw35FjU01AI7S+LenRQYc7IRPkqgKR2fWcrSR0ggFrHu+pIxVdxZMfTYAIXHfHnvLlnXJVeeI0ALmeyjQ8jiaFvmyXk+zRkGuAJg83B167SKhT8KAD69SwvCQ8mRXU+WjUVCt/n0Z0N8gOk9ew8YRET24D64LQKASKbv3520T9LLiilb+mOU5uRsdetcAg7Smwj115b0Ygo1odxnCCBb3fZ2AlpeMrqIPemwoDcG5Bmjsba28lnExwrjGmJn1hnuIPmIqIIjF8Ignq1pP6G0L8sUgwkrbLxz43Rjal7t3PBnd+48PgtgKMxtuWZ/z6INVrrChvt2Dm5f1DTUs6htqOfs1opP22DPma2DPWfNSUUahtKPnL3HucGfC8Enn9y64KEwt+VDBLIDOxbc5/K9G2l4OSBTTpwon2uwONH2Sho+ZMB3S/gxifogzz9MOJ1SDDz6vnERv1Rvg+Dag0j0RkgenJoAIB/PvNYmOv4cxtv+K5T2W+FeAXTS6sCYOYVEW19gvFMh3FqGSoSmI3T8miA/l6u69sBB0OIrnPRzUCsDMh7QPaukqNQCPIHZ3TsLshshHl/WTS1xkQFeYOPtD+QSbbfqQLKTPI+84biEHS1Utx7wHpS4txVgJL0c0I9Bc2VgTG0EpqQiKIjQn1VItD8KYgGc3lL8fZSl0bsdJECVpFZ3iWEoCWAaABRibWfaRPtfw0T7f5JsNA6/F8DEaN+GgvSjQN7mQqJ9s0dziRPee8DlRc6gM4+L+GpE5isl16ANE+1XqrrjtiDg6tDpwapsfO/hW73M2O4jmGjK/YbCTELXeMBHCNxDhzceeK6kXwa+fSdNzKMJ+pOz7nyZHO8k9Ltk97rlNP5rCfeFonRdc/RdrFtOCgFRxNXGxGfUdq+/zBiuc9TDdbM2/Auguz1/Wmdd9/oXAdSF868PCFhVtXdQmAOHOoALSN0KUMz3bTsWlwWA88q+QYZ/gws/ksgUhkr9/6jIP3Jgx1BOhXfDaS0ARDzcaaQNNNziyKWJ0b5eAIyN9v8059yLjLybQxu+Iprp+y4AFKzryUufSIz29jmnC4yK2U9FG8d9POvMOyPpXV/JO/f/6LS9NBm/AXSliqnml5D4WDmiV5XedXshDOfJ4HsE/1QUu3tGAbwRwLsAvCsn21O5WIv9n+eTvDIN+65Iuve6vLNvNs49WprtH6KYGnnFKPLdkeyudUW9e0seAIJs/K/OFa4C7A9KRmRYEv2fpuHXACDn2R44/NwD9wF6diS7a315oUUyfa+RdJEP3G7l5sdGd/3igPSArgK0KR2Jft4An8xmc3VFsY1fO6kH0G2+zLPLtsNhwY0xLStDwI0m2p5tZDoJXWBAL5S91nhsi6R2fU1Y7tXN/GgtI5kHQa+Z8Evv+TDlmCpkR/Yqn5s79Ng5g8Vt1Mc6IXGlAa5yyVnr7/CC6Uul0RKpDtIoyAicTf/pudsfX/bs+bebXZtvsFck2j5h6W4L5N1mpU8Y0BZkvvN0HIs0XlSmfP3vySCbzEk9T8cxpuO19zS1cdTxeLqOYj3WqYnFk7/j7R+C3MO+MTc76WoQA3R4LBjd9YvlXdcnb+fpHcYLbT4vga6YA0ynaCRJFw5n9vcs6p1MOlqi687mSDC9BeETpVNpJKlQ2jUb6Os9n+tZgdX5fLz9cgt7t0/vCorWQjdKSMVG+26dzMmJJdHjlSezpLe58mF3Fd+Jg057d8iJ5Qf1zwOGWGW95euHtWFLoK9sw6Acmaz4XjnpAMwdAJYdrMurmEfLowdSjtpeSfS6Yzw7Vn9Rca6EVzGJ9rCxNSX6Dq/DL0kElZ63FSFdU5IwbqxXcB3zqM9VAN9XPb2xSt4lDvbhCIOb8rKvptht4TZVZfp/52E8dDx9+Z2m1MvSUZ/9hlxSPuoT5MmxTN81U0fZ//MXc6wEi1UAalO798nx55Q3Iyf33gi9H1G6j+BZ6er2V1oAK7HSX4mVfjEBvPKz0kwesOWjPw9+rseFAUA4ENl4+2WC223AEwleFDr7VhqcPRr4X9VBXE+Vf+Iy4ePrs1VtLzWGXRBigTGfzMu+mlAz4DGS7v1yhdh42o6vXwmYVSU/4kiiuSUC/xI5bAyMOVvE+0OrCzyjZ4Se9+2q4ce3Tx1fPwXaI4AbJtpe48AWA8ij+aJ17rJQdhuNmQ+YH0bTvfdVgPdpe1FINt7+QlJLLN3vovIvFrgsdOFbPGMWOPCH0XTv/VOAnQLtUYFbqOp4uaVOJLnTA75M8K68wi8QON3QZENrfxrP7t55uNKOp/BKpnzV9AWgeYGF+n1j9lPmWkC7QueuocHZor4TS/U/NKXHToF2XODmY61L6JkXWOc2+cWX3z1L0Ods8eV3Jxii9PI7/55Jv/yutqMhDO2ZxZffuTQdHge9V5JYIehaB3cPYOYVlL+uOrNv9y2At2IKsFOgnQhwU/Gm6T6CtxpoL+hFPeg9KO7N+r7Ae0AlIMQhjgja7eD6Iw5PDAdM15ZeM5rKp6N+GKmJGTWGHtoItUAMIDdiAfjE+YB5GaC/hnDXU2yHQSpI7bph6jWjU6CdtM5Z8ULnl4p4hoCdhjzOAMsltgD6q4h1lB4FGUIKAGMAGSeUckoZAs56NHkLZyFTTWqugPMAdAO4x0GrrVjwoCYBv556ofNU4VN9sPIVSUJTdT7hv1QyxxlpwBhUqXiQ7jMk1JMYccAeAnshpYoJF3AQ4iDqVTTumgVEDNAnYKMc7oWRDylB8q9BetftlZx+auqmQIu/A7zm4B6fjqowYc8RvDkGIIQMjHw4NotqhdDoiLri+wEgEVmKQ4T2EmYXiqePw1E1Rhpx0D2RTP/mSqNtirtOFT5dFR3OAVXdOq0AzDFiB8QkjDxYOhSPx4NA5xUzCzwjEFROwn5H7oxk3LbyqTaVHH1quqbK0wraSs5bApk97Hd/MNlZHRRUlXChD1IwYR5xl+G+famxFgH+Dl/vVJkC7VPWeTGG//Uo95ZDylNAnSr/O6AdB6CVBEzpqFNlqkyVf+7y/wHAjCz1gvM5bAAAAABJRU5ErkJggg==";
const CLRS=["#0ea5e9","#f59e0b","#10b981","#8b5cf6","#ef4444","#06b6d4","#ec4899","#84cc16","#f97316","#6366f1","#14b8a6","#a855f7"];

const SFIPS={AL:"01",AK:"02",AZ:"04",AR:"05",CA:"06",CO:"08",CT:"09",DE:"10",FL:"12",GA:"13",HI:"15",ID:"16",IL:"17",IN:"18",IA:"19",KS:"20",KY:"21",LA:"22",ME:"23",MD:"24",MA:"25",MI:"26",MN:"27",MS:"28",MO:"29",MT:"30",NE:"31",NV:"32",NH:"33",NJ:"34",NM:"35",NY:"36",NC:"37",ND:"38",OH:"39",OK:"40",OR:"41",PA:"42",RI:"44",SC:"45",SD:"46",TN:"47",TX:"48",UT:"49",VT:"50",VA:"51",WA:"53",WV:"54",WI:"55",WY:"56"};
const FSMAP=Object.fromEntries(Object.entries(SFIPS).map(([k,v])=>[v,k]));
const SNAME={NJ:"New Jersey",FL:"Florida",TX:"Texas",PA:"Pennsylvania",NC:"North Carolina",VA:"Virginia",CO:"Colorado",CT:"Connecticut",RI:"Rhode Island",NY:"New York",OH:"Ohio",DE:"Delaware",AZ:"Arizona",AL:"Alabama",MI:"Michigan",LA:"Louisiana",CA:"California",GA:"Georgia",SC:"South Carolina",TN:"Tennessee",WI:"Wisconsin"};
const RETENTION_DATA=JSON.parse("{\"snapshots\":[\"2026-05-05\",\"2026-05-15\",\"2026-05-19\",\"2026-05-26\",\"2026-06-02\",\"2026-06-09\",\"2026-06-23\",\"2026-06-30\",\"2026-07-07\",\"2026-07-14\",\"2026-07-21\",\"2026-07-28\",\"2026-08-11\",\"2026-08-18\",\"2026-08-25\",\"2026-09-01\",\"2026-09-09\",\"2026-09-15\",\"2026-09-22\",\"2026-09-29\",\"2026-10-06\",\"2026-10-13\",\"2026-10-20\",\"2026-10-27\",\"2026-11-03\",\"2026-11-10\",\"2026-11-17\",\"2026-12-01\",\"2026-12-08\",\"2026-12-15\"],\"global\":[{\"snap\":\"2026-05-05\",\"total\":21456,\"retained\":0,\"new\":21456,\"winback\":0,\"churned\":0,\"retRate\":0,\"chRate\":0},{\"snap\":\"2026-05-15\",\"total\":21580,\"retained\":21264,\"new\":316,\"winback\":0,\"churned\":192,\"retRate\":99.11,\"chRate\":0.89},{\"snap\":\"2026-05-19\",\"total\":21634,\"retained\":21557,\"new\":64,\"winback\":13,\"churned\":23,\"retRate\":99.89,\"chRate\":0.11},{\"snap\":\"2026-05-26\",\"total\":21673,\"retained\":21599,\"new\":64,\"winback\":10,\"churned\":35,\"retRate\":99.84,\"chRate\":0.16},{\"snap\":\"2026-06-02\",\"total\":21555,\"retained\":21502,\"new\":1,\"winback\":52,\"churned\":171,\"retRate\":99.21,\"chRate\":0.79},{\"snap\":\"2026-06-09\",\"total\":21521,\"retained\":21283,\"new\":99,\"winback\":139,\"churned\":272,\"retRate\":98.74,\"chRate\":1.26},{\"snap\":\"2026-06-23\",\"total\":21625,\"retained\":21458,\"new\":139,\"winback\":28,\"churned\":63,\"retRate\":99.71,\"chRate\":0.29},{\"snap\":\"2026-06-30\",\"total\":21577,\"retained\":21570,\"new\":3,\"winback\":4,\"churned\":55,\"retRate\":99.75,\"chRate\":0.25},{\"snap\":\"2026-07-07\",\"total\":21334,\"retained\":21324,\"new\":7,\"winback\":3,\"churned\":253,\"retRate\":98.83,\"chRate\":1.17},{\"snap\":\"2026-07-14\",\"total\":21475,\"retained\":21281,\"new\":164,\"winback\":30,\"churned\":53,\"retRate\":99.75,\"chRate\":0.25},{\"snap\":\"2026-07-21\",\"total\":21458,\"retained\":21449,\"new\":3,\"winback\":6,\"churned\":26,\"retRate\":99.88,\"chRate\":0.12},{\"snap\":\"2026-07-28\",\"total\":21541,\"retained\":21409,\"new\":85,\"winback\":47,\"churned\":49,\"retRate\":99.77,\"chRate\":0.23},{\"snap\":\"2026-08-11\",\"total\":21381,\"retained\":21298,\"new\":67,\"winback\":16,\"churned\":243,\"retRate\":98.87,\"chRate\":1.13},{\"snap\":\"2026-08-18\",\"total\":21418,\"retained\":21334,\"new\":53,\"winback\":31,\"churned\":47,\"retRate\":99.78,\"chRate\":0.22},{\"snap\":\"2026-08-25\",\"total\":21412,\"retained\":21355,\"new\":36,\"winback\":21,\"churned\":63,\"retRate\":99.71,\"chRate\":0.29},{\"snap\":\"2026-09-01\",\"total\":21235,\"retained\":21167,\"new\":20,\"winback\":48,\"churned\":245,\"retRate\":98.86,\"chRate\":1.14},{\"snap\":\"2026-09-09\",\"total\":21181,\"retained\":21090,\"new\":44,\"winback\":47,\"churned\":145,\"retRate\":99.32,\"chRate\":0.68},{\"snap\":\"2026-09-15\",\"total\":21219,\"retained\":21107,\"new\":39,\"winback\":73,\"churned\":74,\"retRate\":99.65,\"chRate\":0.35},{\"snap\":\"2026-09-22\",\"total\":21238,\"retained\":21165,\"new\":29,\"winback\":44,\"churned\":54,\"retRate\":99.75,\"chRate\":0.25},{\"snap\":\"2026-09-29\",\"total\":21246,\"retained\":21173,\"new\":33,\"winback\":40,\"churned\":65,\"retRate\":99.69,\"chRate\":0.31},{\"snap\":\"2026-10-06\",\"total\":21037,\"retained\":20999,\"new\":7,\"winback\":31,\"churned\":247,\"retRate\":98.84,\"chRate\":1.16},{\"snap\":\"2026-10-13\",\"total\":21082,\"retained\":20980,\"new\":46,\"winback\":56,\"churned\":57,\"retRate\":99.73,\"chRate\":0.27},{\"snap\":\"2026-10-20\",\"total\":20995,\"retained\":20921,\"new\":30,\"winback\":44,\"churned\":161,\"retRate\":99.24,\"chRate\":0.76},{\"snap\":\"2026-10-27\",\"total\":20988,\"retained\":20832,\"new\":79,\"winback\":77,\"churned\":163,\"retRate\":99.22,\"chRate\":0.78},{\"snap\":\"2026-11-03\",\"total\":20750,\"retained\":20630,\"new\":55,\"winback\":65,\"churned\":358,\"retRate\":98.29,\"chRate\":1.71},{\"snap\":\"2026-11-10\",\"total\":20740,\"retained\":20558,\"new\":63,\"winback\":119,\"churned\":192,\"retRate\":99.07,\"chRate\":0.93},{\"snap\":\"2026-11-17\",\"total\":20819,\"retained\":20584,\"new\":124,\"winback\":111,\"churned\":156,\"retRate\":99.25,\"chRate\":0.75},{\"snap\":\"2026-12-01\",\"total\":20805,\"retained\":20583,\"new\":128,\"winback\":94,\"churned\":236,\"retRate\":98.87,\"chRate\":1.13},{\"snap\":\"2026-12-08\",\"total\":20679,\"retained\":20598,\"new\":20,\"winback\":61,\"churned\":207,\"retRate\":99.01,\"chRate\":0.99},{\"snap\":\"2026-12-15\",\"total\":20788,\"retained\":20566,\"new\":126,\"winback\":96,\"churned\":113,\"retRate\":99.45,\"chRate\":0.55}],\"byAgency\":[{\"snap\":\"2026-05-05\",\"agency\":\"AMC Care Group\",\"total\":730,\"retained\":0,\"new\":730,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"AllCare Mar\",\"total\":8382,\"retained\":0,\"new\":8382,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Concep Care\",\"total\":5373,\"retained\":0,\"new\":5373,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"GW Ins Group\",\"total\":1659,\"retained\":0,\"new\":1659,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":0,\"new\":5,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"JPM Solutions\",\"total\":212,\"retained\":0,\"new\":212,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"KMRA Group\",\"total\":1136,\"retained\":0,\"new\":1136,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Martell Multi\",\"total\":1041,\"retained\":0,\"new\":1041,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"NextGen Health\",\"total\":4,\"retained\":0,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":0,\"new\":5,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Simarova Senior\",\"total\":1608,\"retained\":0,\"new\":1608,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"TCS & Associates\",\"total\":942,\"retained\":0,\"new\":942,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"agency\":\"Top Tier Health\",\"total\":359,\"retained\":0,\"new\":359,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-15\",\"agency\":\"AMC Care Group\",\"total\":732,\"retained\":726,\"new\":6,\"winback\":0,\"churned\":4,\"retRate\":99.45},{\"snap\":\"2026-05-15\",\"agency\":\"AllCare Mar\",\"total\":8410,\"retained\":8313,\"new\":97,\"winback\":0,\"churned\":69,\"retRate\":99.18},{\"snap\":\"2026-05-15\",\"agency\":\"Concep Care\",\"total\":5403,\"retained\":5328,\"new\":75,\"winback\":0,\"churned\":45,\"retRate\":99.16},{\"snap\":\"2026-05-15\",\"agency\":\"GW Ins Group\",\"total\":1678,\"retained\":1638,\"new\":40,\"winback\":0,\"churned\":21,\"retRate\":98.73},{\"snap\":\"2026-05-15\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"agency\":\"JPM Solutions\",\"total\":222,\"retained\":206,\"new\":16,\"winback\":0,\"churned\":6,\"retRate\":97.17},{\"snap\":\"2026-05-15\",\"agency\":\"KMRA Group\",\"total\":1163,\"retained\":1129,\"new\":34,\"winback\":0,\"churned\":7,\"retRate\":99.38},{\"snap\":\"2026-05-15\",\"agency\":\"Martell Multi\",\"total\":1044,\"retained\":1029,\"new\":15,\"winback\":0,\"churned\":12,\"retRate\":98.85},{\"snap\":\"2026-05-15\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":4,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"agency\":\"Simarova Senior\",\"total\":1603,\"retained\":1586,\"new\":17,\"winback\":0,\"churned\":22,\"retRate\":98.63},{\"snap\":\"2026-05-15\",\"agency\":\"TCS & Associates\",\"total\":948,\"retained\":935,\"new\":13,\"winback\":0,\"churned\":7,\"retRate\":99.26},{\"snap\":\"2026-05-15\",\"agency\":\"Top Tier Health\",\"total\":362,\"retained\":354,\"new\":8,\"winback\":0,\"churned\":5,\"retRate\":98.61},{\"snap\":\"2026-05-19\",\"agency\":\"AMC Care Group\",\"total\":736,\"retained\":732,\"new\":3,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"agency\":\"AllCare Mar\",\"total\":8427,\"retained\":8398,\"new\":26,\"winback\":3,\"churned\":12,\"retRate\":99.86},{\"snap\":\"2026-05-19\",\"agency\":\"Concep Care\",\"total\":5418,\"retained\":5399,\"new\":17,\"winback\":2,\"churned\":4,\"retRate\":99.93},{\"snap\":\"2026-05-19\",\"agency\":\"GW Ins Group\",\"total\":1690,\"retained\":1677,\"new\":10,\"winback\":3,\"churned\":1,\"retRate\":99.94},{\"snap\":\"2026-05-19\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"agency\":\"JPM Solutions\",\"total\":222,\"retained\":221,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.55},{\"snap\":\"2026-05-19\",\"agency\":\"KMRA Group\",\"total\":1167,\"retained\":1162,\"new\":3,\"winback\":2,\"churned\":1,\"retRate\":99.91},{\"snap\":\"2026-05-19\",\"agency\":\"Martell Multi\",\"total\":1045,\"retained\":1044,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"agency\":\"Simarova Senior\",\"total\":1602,\"retained\":1599,\"new\":3,\"winback\":0,\"churned\":4,\"retRate\":99.75},{\"snap\":\"2026-05-19\",\"agency\":\"TCS & Associates\",\"total\":949,\"retained\":947,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.89},{\"snap\":\"2026-05-19\",\"agency\":\"Top Tier Health\",\"total\":363,\"retained\":362,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"AMC Care Group\",\"total\":740,\"retained\":736,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"AllCare Mar\",\"total\":8442,\"retained\":8413,\"new\":24,\"winback\":5,\"churned\":14,\"retRate\":99.83},{\"snap\":\"2026-05-26\",\"agency\":\"Concep Care\",\"total\":5421,\"retained\":5408,\"new\":12,\"winback\":1,\"churned\":10,\"retRate\":99.82},{\"snap\":\"2026-05-26\",\"agency\":\"GW Ins Group\",\"total\":1694,\"retained\":1685,\"new\":9,\"winback\":0,\"churned\":5,\"retRate\":99.7},{\"snap\":\"2026-05-26\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"JPM Solutions\",\"total\":228,\"retained\":222,\"new\":5,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"KMRA Group\",\"total\":1171,\"retained\":1167,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"Martell Multi\",\"total\":1045,\"retained\":1042,\"new\":3,\"winback\":0,\"churned\":3,\"retRate\":99.71},{\"snap\":\"2026-05-26\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"Simarova Senior\",\"total\":1604,\"retained\":1599,\"new\":3,\"winback\":2,\"churned\":3,\"retRate\":99.81},{\"snap\":\"2026-05-26\",\"agency\":\"TCS & Associates\",\"total\":949,\"retained\":949,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"agency\":\"Top Tier Health\",\"total\":364,\"retained\":363,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"agency\":\"AMC Care Group\",\"total\":733,\"retained\":732,\"new\":0,\"winback\":1,\"churned\":8,\"retRate\":98.92},{\"snap\":\"2026-06-02\",\"agency\":\"AllCare Mar\",\"total\":8397,\"retained\":8374,\"new\":0,\"winback\":23,\"churned\":68,\"retRate\":99.19},{\"snap\":\"2026-06-02\",\"agency\":\"Concep Care\",\"total\":5395,\"retained\":5382,\"new\":0,\"winback\":13,\"churned\":39,\"retRate\":99.28},{\"snap\":\"2026-06-02\",\"agency\":\"GW Ins Group\",\"total\":1676,\"retained\":1670,\"new\":0,\"winback\":6,\"churned\":24,\"retRate\":98.58},{\"snap\":\"2026-06-02\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"agency\":\"JPM Solutions\",\"total\":223,\"retained\":222,\"new\":1,\"winback\":0,\"churned\":6,\"retRate\":97.37},{\"snap\":\"2026-06-02\",\"agency\":\"KMRA Group\",\"total\":1161,\"retained\":1160,\"new\":0,\"winback\":1,\"churned\":11,\"retRate\":99.06},{\"snap\":\"2026-06-02\",\"agency\":\"Martell Multi\",\"total\":1045,\"retained\":1042,\"new\":0,\"winback\":3,\"churned\":3,\"retRate\":99.71},{\"snap\":\"2026-06-02\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"agency\":\"Simarova Senior\",\"total\":1601,\"retained\":1596,\"new\":0,\"winback\":5,\"churned\":8,\"retRate\":99.5},{\"snap\":\"2026-06-02\",\"agency\":\"TCS & Associates\",\"total\":947,\"retained\":946,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":99.68},{\"snap\":\"2026-06-02\",\"agency\":\"Top Tier Health\",\"total\":362,\"retained\":362,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.45},{\"snap\":\"2026-06-09\",\"agency\":\"AMC Care Group\",\"total\":730,\"retained\":723,\"new\":0,\"winback\":7,\"churned\":10,\"retRate\":98.64},{\"snap\":\"2026-06-09\",\"agency\":\"AllCare Mar\",\"total\":8389,\"retained\":8297,\"new\":38,\"winback\":54,\"churned\":100,\"retRate\":98.81},{\"snap\":\"2026-06-09\",\"agency\":\"Concep Care\",\"total\":5364,\"retained\":5324,\"new\":13,\"winback\":27,\"churned\":71,\"retRate\":98.68},{\"snap\":\"2026-06-09\",\"agency\":\"GW Ins Group\",\"total\":1693,\"retained\":1651,\"new\":20,\"winback\":22,\"churned\":25,\"retRate\":98.51},{\"snap\":\"2026-06-09\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"agency\":\"JPM Solutions\",\"total\":232,\"retained\":220,\"new\":6,\"winback\":6,\"churned\":3,\"retRate\":98.65},{\"snap\":\"2026-06-09\",\"agency\":\"KMRA Group\",\"total\":1163,\"retained\":1142,\"new\":13,\"winback\":8,\"churned\":19,\"retRate\":98.36},{\"snap\":\"2026-06-09\",\"agency\":\"Martell Multi\",\"total\":1042,\"retained\":1033,\"new\":6,\"winback\":3,\"churned\":12,\"retRate\":98.85},{\"snap\":\"2026-06-09\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"agency\":\"Simarova Senior\",\"total\":1593,\"retained\":1581,\"new\":4,\"winback\":8,\"churned\":20,\"retRate\":98.75},{\"snap\":\"2026-06-09\",\"agency\":\"TCS & Associates\",\"total\":936,\"retained\":933,\"new\":1,\"winback\":2,\"churned\":14,\"retRate\":98.52},{\"snap\":\"2026-06-09\",\"agency\":\"Top Tier Health\",\"total\":364,\"retained\":361,\"new\":1,\"winback\":2,\"churned\":1,\"retRate\":99.72},{\"snap\":\"2026-06-23\",\"agency\":\"AMC CARE GROUP LLC\",\"total\":734,\"retained\":0,\"new\":734,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-06-23\",\"agency\":\"AllCare Mar\",\"total\":8421,\"retained\":8357,\"new\":56,\"winback\":8,\"churned\":32,\"retRate\":99.62},{\"snap\":\"2026-06-23\",\"agency\":\"Concep Care\",\"total\":5373,\"retained\":5351,\"new\":17,\"winback\":5,\"churned\":13,\"retRate\":99.76},{\"snap\":\"2026-06-23\",\"agency\":\"GW Ins Group\",\"total\":1726,\"retained\":1689,\"new\":31,\"winback\":6,\"churned\":4,\"retRate\":99.76},{\"snap\":\"2026-06-23\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"agency\":\"JPM Solutions\",\"total\":245,\"retained\":232,\"new\":11,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"agency\":\"KMRA Group\",\"total\":1171,\"retained\":1160,\"new\":10,\"winback\":1,\"churned\":3,\"retRate\":99.74},{\"snap\":\"2026-06-23\",\"agency\":\"Martell Multi\",\"total\":1048,\"retained\":1039,\"new\":9,\"winback\":0,\"churned\":3,\"retRate\":99.71},{\"snap\":\"2026-06-23\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"agency\":\"Simarova Senior\",\"total\":1590,\"retained\":1589,\"new\":1,\"winback\":0,\"churned\":4,\"retRate\":99.75},{\"snap\":\"2026-06-23\",\"agency\":\"TCS & Associates\",\"total\":936,\"retained\":934,\"new\":0,\"winback\":2,\"churned\":2,\"retRate\":99.79},{\"snap\":\"2026-06-23\",\"agency\":\"Top Tier Health\",\"total\":366,\"retained\":362,\"new\":4,\"winback\":0,\"churned\":2,\"retRate\":99.45},{\"snap\":\"2026-06-30\",\"agency\":\"AMC CARE GROUP LLC\",\"total\":731,\"retained\":731,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":99.59},{\"snap\":\"2026-06-30\",\"agency\":\"AllCare Mar\",\"total\":8400,\"retained\":8393,\"new\":3,\"winback\":4,\"churned\":28,\"retRate\":99.67},{\"snap\":\"2026-06-30\",\"agency\":\"Concep Care\",\"total\":5357,\"retained\":5357,\"new\":0,\"winback\":0,\"churned\":16,\"retRate\":99.7},{\"snap\":\"2026-06-30\",\"agency\":\"GW Ins Group\",\"total\":1721,\"retained\":1721,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":99.71},{\"snap\":\"2026-06-30\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"agency\":\"JPM Solutions\",\"total\":245,\"retained\":245,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"agency\":\"KMRA Group\",\"total\":1179,\"retained\":1170,\"new\":7,\"winback\":2,\"churned\":1,\"retRate\":99.91},{\"snap\":\"2026-06-30\",\"agency\":\"Martell Multi\",\"total\":1044,\"retained\":1044,\"new\":0,\"winback\":0,\"churned\":4,\"retRate\":99.62},{\"snap\":\"2026-06-30\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"agency\":\"Simarova Senior\",\"total\":1585,\"retained\":1585,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":99.69},{\"snap\":\"2026-06-30\",\"agency\":\"TCS & Associates\",\"total\":934,\"retained\":934,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.79},{\"snap\":\"2026-06-30\",\"agency\":\"Top Tier Health\",\"total\":366,\"retained\":366,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"agency\":\"AMC CARE GROUP LLC\",\"total\":729,\"retained\":729,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.73},{\"snap\":\"2026-07-07\",\"agency\":\"AllCare Mar\",\"total\":8284,\"retained\":8278,\"new\":5,\"winback\":1,\"churned\":122,\"retRate\":98.55},{\"snap\":\"2026-07-07\",\"agency\":\"Concep Care\",\"total\":5305,\"retained\":5305,\"new\":0,\"winback\":0,\"churned\":52,\"retRate\":99.03},{\"snap\":\"2026-07-07\",\"agency\":\"GW Ins Group\",\"total\":1698,\"retained\":1695,\"new\":3,\"winback\":0,\"churned\":26,\"retRate\":98.49},{\"snap\":\"2026-07-07\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"agency\":\"JPM Solutions\",\"total\":242,\"retained\":242,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":98.78},{\"snap\":\"2026-07-07\",\"agency\":\"KMRA Group\",\"total\":1171,\"retained\":1170,\"new\":1,\"winback\":0,\"churned\":9,\"retRate\":99.24},{\"snap\":\"2026-07-07\",\"agency\":\"Martell Multi\",\"total\":1037,\"retained\":1036,\"new\":0,\"winback\":1,\"churned\":8,\"retRate\":99.23},{\"snap\":\"2026-07-07\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"agency\":\"Simarova Senior\",\"total\":1569,\"retained\":1569,\"new\":0,\"winback\":0,\"churned\":16,\"retRate\":98.99},{\"snap\":\"2026-07-07\",\"agency\":\"TCS & ASSOCIATES\",\"total\":921,\"retained\":0,\"new\":921,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-07-07\",\"agency\":\"Top Tier Health\",\"total\":363,\"retained\":363,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":99.18},{\"snap\":\"2026-07-14\",\"agency\":\"AMC Care Group\",\"total\":734,\"retained\":0,\"new\":13,\"winback\":721,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-07-14\",\"agency\":\"AllCare Mar\",\"total\":8371,\"retained\":8267,\"new\":88,\"winback\":16,\"churned\":17,\"retRate\":99.79},{\"snap\":\"2026-07-14\",\"agency\":\"Concep Care\",\"total\":5304,\"retained\":5288,\"new\":15,\"winback\":1,\"churned\":17,\"retRate\":99.68},{\"snap\":\"2026-07-14\",\"agency\":\"GW Ins Group\",\"total\":1724,\"retained\":1693,\"new\":24,\"winback\":7,\"churned\":5,\"retRate\":99.71},{\"snap\":\"2026-07-14\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"agency\":\"JPM Solutions\",\"total\":242,\"retained\":241,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.59},{\"snap\":\"2026-07-14\",\"agency\":\"KMRA Group\",\"total\":1183,\"retained\":1168,\"new\":15,\"winback\":0,\"churned\":3,\"retRate\":99.74},{\"snap\":\"2026-07-14\",\"agency\":\"Martell Multi\",\"total\":1047,\"retained\":1036,\"new\":11,\"winback\":0,\"churned\":1,\"retRate\":99.9},{\"snap\":\"2026-07-14\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"agency\":\"Simarova Senior\",\"total\":1569,\"retained\":1565,\"new\":4,\"winback\":0,\"churned\":4,\"retRate\":99.75},{\"snap\":\"2026-07-14\",\"agency\":\"TCS & ASSOCIATES\",\"total\":923,\"retained\":919,\"new\":4,\"winback\":0,\"churned\":2,\"retRate\":99.78},{\"snap\":\"2026-07-14\",\"agency\":\"Top Tier Health\",\"total\":363,\"retained\":362,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.72},{\"snap\":\"2026-07-21\",\"agency\":\"AMC Care Group\",\"total\":733,\"retained\":733,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.86},{\"snap\":\"2026-07-21\",\"agency\":\"AllCare Mar\",\"total\":8364,\"retained\":8361,\"new\":2,\"winback\":1,\"churned\":10,\"retRate\":99.88},{\"snap\":\"2026-07-21\",\"agency\":\"Concep Care\",\"total\":5302,\"retained\":5300,\"new\":0,\"winback\":2,\"churned\":4,\"retRate\":99.92},{\"snap\":\"2026-07-21\",\"agency\":\"GW Ins Group\",\"total\":1719,\"retained\":1718,\"new\":0,\"winback\":1,\"churned\":6,\"retRate\":99.65},{\"snap\":\"2026-07-21\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"agency\":\"JPM Solutions\",\"total\":242,\"retained\":241,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.59},{\"snap\":\"2026-07-21\",\"agency\":\"KMRA Group\",\"total\":1184,\"retained\":1182,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.92},{\"snap\":\"2026-07-21\",\"agency\":\"Martell Multi\",\"total\":1047,\"retained\":1047,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"agency\":\"Simarova Senior\",\"total\":1568,\"retained\":1568,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.94},{\"snap\":\"2026-07-21\",\"agency\":\"TCS & ASSOCIATES\",\"total\":921,\"retained\":921,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.78},{\"snap\":\"2026-07-21\",\"agency\":\"Top Tier Health\",\"total\":363,\"retained\":363,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"agency\":\"AMC Care Group\",\"total\":742,\"retained\":732,\"new\":6,\"winback\":4,\"churned\":1,\"retRate\":99.86},{\"snap\":\"2026-07-28\",\"agency\":\"AllCare Mar\",\"total\":8398,\"retained\":8340,\"new\":41,\"winback\":17,\"churned\":24,\"retRate\":99.71},{\"snap\":\"2026-07-28\",\"agency\":\"Concep Care\",\"total\":5295,\"retained\":5288,\"new\":0,\"winback\":7,\"churned\":14,\"retRate\":99.74},{\"snap\":\"2026-07-28\",\"agency\":\"GW Ins Group\",\"total\":1736,\"retained\":1715,\"new\":14,\"winback\":7,\"churned\":4,\"retRate\":99.77},{\"snap\":\"2026-07-28\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"agency\":\"JPM Solutions\",\"total\":246,\"retained\":241,\"new\":4,\"winback\":1,\"churned\":1,\"retRate\":99.59},{\"snap\":\"2026-07-28\",\"agency\":\"KMRA Group\",\"total\":1200,\"retained\":1184,\"new\":12,\"winback\":4,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"agency\":\"Martell Multi\",\"total\":1054,\"retained\":1045,\"new\":6,\"winback\":3,\"churned\":2,\"retRate\":99.81},{\"snap\":\"2026-07-28\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"agency\":\"Simarova Senior\",\"total\":1565,\"retained\":1565,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":99.81},{\"snap\":\"2026-07-28\",\"agency\":\"TCS & Associates\",\"total\":923,\"retained\":0,\"new\":3,\"winback\":920,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-07-28\",\"agency\":\"Top Tier Health\",\"total\":367,\"retained\":362,\"new\":4,\"winback\":1,\"churned\":1,\"retRate\":99.72},{\"snap\":\"2026-08-11\",\"agency\":\"AMC Care Group\",\"total\":739,\"retained\":736,\"new\":3,\"winback\":0,\"churned\":6,\"retRate\":99.19},{\"snap\":\"2026-08-11\",\"agency\":\"AllCare Mar\",\"total\":8332,\"retained\":8298,\"new\":28,\"winback\":6,\"churned\":100,\"retRate\":98.81},{\"snap\":\"2026-08-11\",\"agency\":\"Concep Care\",\"total\":5228,\"retained\":5227,\"new\":0,\"winback\":1,\"churned\":68,\"retRate\":98.72},{\"snap\":\"2026-08-11\",\"agency\":\"GW Ins Group\",\"total\":1733,\"retained\":1715,\"new\":16,\"winback\":2,\"churned\":21,\"retRate\":98.79},{\"snap\":\"2026-08-11\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"agency\":\"JPM Solutions\",\"total\":251,\"retained\":244,\"new\":7,\"winback\":0,\"churned\":2,\"retRate\":99.19},{\"snap\":\"2026-08-11\",\"agency\":\"KMRA Group\",\"total\":1198,\"retained\":1188,\"new\":9,\"winback\":1,\"churned\":12,\"retRate\":99.0},{\"snap\":\"2026-08-11\",\"agency\":\"Martell Multi\",\"total\":1056,\"retained\":1049,\"new\":6,\"winback\":1,\"churned\":5,\"retRate\":99.53},{\"snap\":\"2026-08-11\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"agency\":\"Simarova Senior\",\"total\":1551,\"retained\":1550,\"new\":0,\"winback\":1,\"churned\":15,\"retRate\":99.04},{\"snap\":\"2026-08-11\",\"agency\":\"TCS & Associates\",\"total\":909,\"retained\":909,\"new\":0,\"winback\":0,\"churned\":14,\"retRate\":98.48},{\"snap\":\"2026-08-11\",\"agency\":\"Top Tier Health\",\"total\":369,\"retained\":365,\"new\":4,\"winback\":0,\"churned\":2,\"retRate\":99.46},{\"snap\":\"2026-08-18\",\"agency\":\"ALFARY GROUP\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-08-18\",\"agency\":\"AMC Care Group\",\"total\":713,\"retained\":710,\"new\":2,\"winback\":1,\"churned\":29,\"retRate\":96.08},{\"snap\":\"2026-08-18\",\"agency\":\"AllCare Mar\",\"total\":8393,\"retained\":8295,\"new\":88,\"winback\":10,\"churned\":37,\"retRate\":99.56},{\"snap\":\"2026-08-18\",\"agency\":\"Concep Care\",\"total\":5247,\"retained\":5211,\"new\":22,\"winback\":14,\"churned\":17,\"retRate\":99.67},{\"snap\":\"2026-08-18\",\"agency\":\"GW Ins Group\",\"total\":1727,\"retained\":1715,\"new\":7,\"winback\":5,\"churned\":18,\"retRate\":98.96},{\"snap\":\"2026-08-18\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"agency\":\"JPM Solutions\",\"total\":245,\"retained\":242,\"new\":1,\"winback\":2,\"churned\":9,\"retRate\":96.41},{\"snap\":\"2026-08-18\",\"agency\":\"KMRA Group\",\"total\":1200,\"retained\":1196,\"new\":4,\"winback\":0,\"churned\":2,\"retRate\":99.83},{\"snap\":\"2026-08-18\",\"agency\":\"Martell Multi\",\"total\":1051,\"retained\":1048,\"new\":3,\"winback\":0,\"churned\":8,\"retRate\":99.24},{\"snap\":\"2026-08-18\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"agency\":\"Simarova Senior\",\"total\":1549,\"retained\":1549,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.87},{\"snap\":\"2026-08-18\",\"agency\":\"TCS & Associates\",\"total\":896,\"retained\":894,\"new\":2,\"winback\":0,\"churned\":15,\"retRate\":98.35},{\"snap\":\"2026-08-18\",\"agency\":\"Top Tier Health\",\"total\":381,\"retained\":369,\"new\":12,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"agency\":\"AMC Care Group\",\"total\":718,\"retained\":699,\"new\":4,\"winback\":15,\"churned\":14,\"retRate\":98.04},{\"snap\":\"2026-08-25\",\"agency\":\"AllCare Mar\",\"total\":8392,\"retained\":8333,\"new\":41,\"winback\":18,\"churned\":60,\"retRate\":99.29},{\"snap\":\"2026-08-25\",\"agency\":\"Concep Care\",\"total\":5235,\"retained\":5211,\"new\":10,\"winback\":14,\"churned\":36,\"retRate\":99.31},{\"snap\":\"2026-08-25\",\"agency\":\"GW Ins Group\",\"total\":1729,\"retained\":1720,\"new\":3,\"winback\":6,\"churned\":7,\"retRate\":99.59},{\"snap\":\"2026-08-25\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"agency\":\"JPM Solutions\",\"total\":251,\"retained\":245,\"new\":1,\"winback\":5,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"agency\":\"KMRA Group\",\"total\":1204,\"retained\":1197,\"new\":7,\"winback\":0,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-08-25\",\"agency\":\"Martell Multi\",\"total\":1054,\"retained\":1048,\"new\":3,\"winback\":3,\"churned\":3,\"retRate\":99.71},{\"snap\":\"2026-08-25\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"agency\":\"Simarova Senior\",\"total\":1545,\"retained\":1544,\"new\":0,\"winback\":1,\"churned\":5,\"retRate\":99.68},{\"snap\":\"2026-08-25\",\"agency\":\"TCS & Associates\",\"total\":891,\"retained\":887,\"new\":0,\"winback\":4,\"churned\":9,\"retRate\":99.0},{\"snap\":\"2026-08-25\",\"agency\":\"Top Tier Health\",\"total\":378,\"retained\":373,\"new\":5,\"winback\":0,\"churned\":8,\"retRate\":97.9},{\"snap\":\"2026-09-01\",\"agency\":\"AMC Care Group\",\"total\":708,\"retained\":694,\"new\":1,\"winback\":13,\"churned\":24,\"retRate\":96.66},{\"snap\":\"2026-09-01\",\"agency\":\"AllCare Mar\",\"total\":8322,\"retained\":8267,\"new\":20,\"winback\":35,\"churned\":125,\"retRate\":98.51},{\"snap\":\"2026-09-01\",\"agency\":\"Concep Care\",\"total\":5190,\"retained\":5159,\"new\":8,\"winback\":23,\"churned\":76,\"retRate\":98.55},{\"snap\":\"2026-09-01\",\"agency\":\"GW Ins Group\",\"total\":1718,\"retained\":1705,\"new\":4,\"winback\":9,\"churned\":24,\"retRate\":98.61},{\"snap\":\"2026-09-01\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"agency\":\"JPM Solutions\",\"total\":244,\"retained\":243,\"new\":1,\"winback\":0,\"churned\":8,\"retRate\":96.81},{\"snap\":\"2026-09-01\",\"agency\":\"KMRA Group\",\"total\":1199,\"retained\":1194,\"new\":3,\"winback\":2,\"churned\":10,\"retRate\":99.17},{\"snap\":\"2026-09-01\",\"agency\":\"Martell Multi\",\"total\":1043,\"retained\":1042,\"new\":1,\"winback\":0,\"churned\":12,\"retRate\":98.86},{\"snap\":\"2026-09-01\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"agency\":\"Simarova Senior\",\"total\":1534,\"retained\":1530,\"new\":0,\"winback\":4,\"churned\":15,\"retRate\":99.03},{\"snap\":\"2026-09-01\",\"agency\":\"TCS & Associates\",\"total\":884,\"retained\":875,\"new\":0,\"winback\":9,\"churned\":16,\"retRate\":98.2},{\"snap\":\"2026-09-01\",\"agency\":\"Top Tier Health\",\"total\":378,\"retained\":372,\"new\":2,\"winback\":4,\"churned\":6,\"retRate\":98.41},{\"snap\":\"2026-09-09\",\"agency\":\"AMC Care Group\",\"total\":702,\"retained\":682,\"new\":3,\"winback\":17,\"churned\":26,\"retRate\":96.33},{\"snap\":\"2026-09-09\",\"agency\":\"AllCare Mar\",\"total\":8306,\"retained\":8236,\"new\":19,\"winback\":51,\"churned\":86,\"retRate\":98.97},{\"snap\":\"2026-09-09\",\"agency\":\"Concep Care\",\"total\":5158,\"retained\":5136,\"new\":3,\"winback\":19,\"churned\":54,\"retRate\":98.96},{\"snap\":\"2026-09-09\",\"agency\":\"GW Ins Group\",\"total\":1722,\"retained\":1707,\"new\":8,\"winback\":7,\"churned\":11,\"retRate\":99.36},{\"snap\":\"2026-09-09\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"agency\":\"JPM Solutions\",\"total\":250,\"retained\":243,\"new\":3,\"winback\":4,\"churned\":1,\"retRate\":99.59},{\"snap\":\"2026-09-09\",\"agency\":\"KMRA Group\",\"total\":1203,\"retained\":1196,\"new\":7,\"winback\":0,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-09-09\",\"agency\":\"Martell Multi\",\"total\":1050,\"retained\":1039,\"new\":4,\"winback\":7,\"churned\":4,\"retRate\":99.62},{\"snap\":\"2026-09-09\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"agency\":\"Simarova Senior\",\"total\":1527,\"retained\":1525,\"new\":0,\"winback\":2,\"churned\":9,\"retRate\":99.41},{\"snap\":\"2026-09-09\",\"agency\":\"TCS & Associates\",\"total\":866,\"retained\":855,\"new\":0,\"winback\":11,\"churned\":29,\"retRate\":96.72},{\"snap\":\"2026-09-09\",\"agency\":\"Top Tier Health\",\"total\":382,\"retained\":374,\"new\":5,\"winback\":3,\"churned\":4,\"retRate\":98.94},{\"snap\":\"2026-09-15\",\"agency\":\"AMC Care Group\",\"total\":712,\"retained\":685,\"new\":3,\"winback\":24,\"churned\":17,\"retRate\":97.58},{\"snap\":\"2026-09-15\",\"agency\":\"AllCare Mar\",\"total\":8331,\"retained\":8240,\"new\":30,\"winback\":61,\"churned\":66,\"retRate\":99.21},{\"snap\":\"2026-09-15\",\"agency\":\"Concep Care\",\"total\":5156,\"retained\":5128,\"new\":1,\"winback\":27,\"churned\":30,\"retRate\":99.42},{\"snap\":\"2026-09-15\",\"agency\":\"GW Ins Group\",\"total\":1722,\"retained\":1711,\"new\":4,\"winback\":7,\"churned\":11,\"retRate\":99.36},{\"snap\":\"2026-09-15\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"agency\":\"JPM Solutions\",\"total\":249,\"retained\":245,\"new\":1,\"winback\":3,\"churned\":5,\"retRate\":98.0},{\"snap\":\"2026-09-15\",\"agency\":\"KMRA Group\",\"total\":1198,\"retained\":1198,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":99.58},{\"snap\":\"2026-09-15\",\"agency\":\"Martell Multi\",\"total\":1049,\"retained\":1043,\"new\":2,\"winback\":4,\"churned\":7,\"retRate\":99.33},{\"snap\":\"2026-09-15\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"agency\":\"Simarova Senior\",\"total\":1532,\"retained\":1522,\"new\":0,\"winback\":10,\"churned\":5,\"retRate\":99.67},{\"snap\":\"2026-09-15\",\"agency\":\"TCS & Associates\",\"total\":867,\"retained\":857,\"new\":0,\"winback\":10,\"churned\":9,\"retRate\":98.96},{\"snap\":\"2026-09-15\",\"agency\":\"Top Tier Health\",\"total\":388,\"retained\":380,\"new\":3,\"winback\":5,\"churned\":2,\"retRate\":99.48},{\"snap\":\"2026-09-22\",\"agency\":\"ALFARY GROUP\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-09-22\",\"agency\":\"AMC Care Group\",\"total\":708,\"retained\":694,\"new\":1,\"winback\":13,\"churned\":18,\"retRate\":97.47},{\"snap\":\"2026-09-22\",\"agency\":\"AllCare Mar\",\"total\":8344,\"retained\":8275,\"new\":17,\"winback\":52,\"churned\":56,\"retRate\":99.33},{\"snap\":\"2026-09-22\",\"agency\":\"Concep Care\",\"total\":5148,\"retained\":5122,\"new\":0,\"winback\":26,\"churned\":34,\"retRate\":99.34},{\"snap\":\"2026-09-22\",\"agency\":\"GW Ins Group\",\"total\":1734,\"retained\":1717,\"new\":8,\"winback\":9,\"churned\":5,\"retRate\":99.71},{\"snap\":\"2026-09-22\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"agency\":\"JPM Solutions\",\"total\":253,\"retained\":248,\"new\":1,\"winback\":4,\"churned\":1,\"retRate\":99.6},{\"snap\":\"2026-09-22\",\"agency\":\"KMRA Group\",\"total\":1202,\"retained\":1198,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"agency\":\"Martell Multi\",\"total\":1051,\"retained\":1043,\"new\":4,\"winback\":4,\"churned\":6,\"retRate\":99.43},{\"snap\":\"2026-09-22\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"agency\":\"Simarova Senior\",\"total\":1529,\"retained\":1527,\"new\":0,\"winback\":2,\"churned\":5,\"retRate\":99.67},{\"snap\":\"2026-09-22\",\"agency\":\"TCS & Associates\",\"total\":864,\"retained\":856,\"new\":0,\"winback\":8,\"churned\":11,\"retRate\":98.73},{\"snap\":\"2026-09-22\",\"agency\":\"Top Tier Health\",\"total\":389,\"retained\":386,\"new\":1,\"winback\":2,\"churned\":2,\"retRate\":99.48},{\"snap\":\"2026-09-29\",\"agency\":\"AMC Care Group\",\"total\":712,\"retained\":695,\"new\":1,\"winback\":16,\"churned\":13,\"retRate\":98.16},{\"snap\":\"2026-09-29\",\"agency\":\"AllCare Mar\",\"total\":8349,\"retained\":8289,\"new\":13,\"winback\":47,\"churned\":55,\"retRate\":99.34},{\"snap\":\"2026-09-29\",\"agency\":\"Concep Care\",\"total\":5144,\"retained\":5114,\"new\":0,\"winback\":30,\"churned\":34,\"retRate\":99.34},{\"snap\":\"2026-09-29\",\"agency\":\"GW Ins Group\",\"total\":1734,\"retained\":1721,\"new\":8,\"winback\":5,\"churned\":13,\"retRate\":99.25},{\"snap\":\"2026-09-29\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"agency\":\"JPM Solutions\",\"total\":253,\"retained\":247,\"new\":4,\"winback\":2,\"churned\":6,\"retRate\":97.63},{\"snap\":\"2026-09-29\",\"agency\":\"KMRA Group\",\"total\":1204,\"retained\":1200,\"new\":4,\"winback\":0,\"churned\":2,\"retRate\":99.83},{\"snap\":\"2026-09-29\",\"agency\":\"Martell Multi\",\"total\":1052,\"retained\":1047,\"new\":2,\"winback\":3,\"churned\":4,\"retRate\":99.62},{\"snap\":\"2026-09-29\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"agency\":\"Simarova Senior\",\"total\":1528,\"retained\":1527,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.87},{\"snap\":\"2026-09-29\",\"agency\":\"TCS & Associates\",\"total\":864,\"retained\":854,\"new\":0,\"winback\":10,\"churned\":10,\"retRate\":98.84},{\"snap\":\"2026-09-29\",\"agency\":\"Top Tier Health\",\"total\":391,\"retained\":386,\"new\":2,\"winback\":3,\"churned\":3,\"retRate\":99.23},{\"snap\":\"2026-10-06\",\"agency\":\"AMC Care Group\",\"total\":705,\"retained\":687,\"new\":1,\"winback\":17,\"churned\":25,\"retRate\":96.49},{\"snap\":\"2026-10-06\",\"agency\":\"AllCare Mar\",\"total\":8265,\"retained\":8221,\"new\":3,\"winback\":41,\"churned\":128,\"retRate\":98.47},{\"snap\":\"2026-10-06\",\"agency\":\"Concep Care\",\"total\":5100,\"retained\":5075,\"new\":0,\"winback\":25,\"churned\":69,\"retRate\":98.66},{\"snap\":\"2026-10-06\",\"agency\":\"GW Ins Group\",\"total\":1710,\"retained\":1704,\"new\":1,\"winback\":5,\"churned\":30,\"retRate\":98.27},{\"snap\":\"2026-10-06\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"agency\":\"JPM Solutions\",\"total\":253,\"retained\":249,\"new\":1,\"winback\":3,\"churned\":4,\"retRate\":98.42},{\"snap\":\"2026-10-06\",\"agency\":\"KMRA Group\",\"total\":1191,\"retained\":1191,\"new\":0,\"winback\":0,\"churned\":13,\"retRate\":98.92},{\"snap\":\"2026-10-06\",\"agency\":\"Martell Multi\",\"total\":1044,\"retained\":1042,\"new\":1,\"winback\":1,\"churned\":10,\"retRate\":99.05},{\"snap\":\"2026-10-06\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"agency\":\"Simarova Senior\",\"total\":1514,\"retained\":1513,\"new\":0,\"winback\":1,\"churned\":15,\"retRate\":99.02},{\"snap\":\"2026-10-06\",\"agency\":\"TCS & Associates\",\"total\":852,\"retained\":844,\"new\":0,\"winback\":8,\"churned\":20,\"retRate\":97.69},{\"snap\":\"2026-10-06\",\"agency\":\"Top Tier Health\",\"total\":388,\"retained\":381,\"new\":4,\"winback\":3,\"churned\":10,\"retRate\":97.44},{\"snap\":\"2026-10-13\",\"agency\":\"AMC Care Group\",\"total\":707,\"retained\":688,\"new\":5,\"winback\":14,\"churned\":17,\"retRate\":97.59},{\"snap\":\"2026-10-13\",\"agency\":\"AllCare Mar\",\"total\":8278,\"retained\":8208,\"new\":18,\"winback\":52,\"churned\":57,\"retRate\":99.31},{\"snap\":\"2026-10-13\",\"agency\":\"Concep Care\",\"total\":5094,\"retained\":5067,\"new\":0,\"winback\":27,\"churned\":33,\"retRate\":99.35},{\"snap\":\"2026-10-13\",\"agency\":\"GW Ins Group\",\"total\":1734,\"retained\":1705,\"new\":14,\"winback\":15,\"churned\":5,\"retRate\":99.71},{\"snap\":\"2026-10-13\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"agency\":\"JPM Solutions\",\"total\":254,\"retained\":250,\"new\":1,\"winback\":3,\"churned\":3,\"retRate\":98.81},{\"snap\":\"2026-10-13\",\"agency\":\"KMRA Group\",\"total\":1196,\"retained\":1190,\"new\":4,\"winback\":2,\"churned\":1,\"retRate\":99.92},{\"snap\":\"2026-10-13\",\"agency\":\"Martell Multi\",\"total\":1051,\"retained\":1042,\"new\":7,\"winback\":2,\"churned\":2,\"retRate\":99.81},{\"snap\":\"2026-10-13\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"agency\":\"Simarova Senior\",\"total\":1512,\"retained\":1510,\"new\":0,\"winback\":2,\"churned\":4,\"retRate\":99.74},{\"snap\":\"2026-10-13\",\"agency\":\"TCS & Associates\",\"total\":849,\"retained\":841,\"new\":0,\"winback\":8,\"churned\":11,\"retRate\":98.71},{\"snap\":\"2026-10-13\",\"agency\":\"Top Tier Health\",\"total\":392,\"retained\":384,\"new\":2,\"winback\":6,\"churned\":4,\"retRate\":98.97},{\"snap\":\"2026-10-20\",\"agency\":\"AMC Care Group\",\"total\":707,\"retained\":693,\"new\":1,\"winback\":13,\"churned\":14,\"retRate\":98.02},{\"snap\":\"2026-10-20\",\"agency\":\"AllCare Mar\",\"total\":8277,\"retained\":8210,\"new\":21,\"winback\":46,\"churned\":68,\"retRate\":99.18},{\"snap\":\"2026-10-20\",\"agency\":\"Concep Care\",\"total\":5044,\"retained\":5010,\"new\":0,\"winback\":34,\"churned\":84,\"retRate\":98.35},{\"snap\":\"2026-10-20\",\"agency\":\"GW Ins Group\",\"total\":1723,\"retained\":1711,\"new\":9,\"winback\":3,\"churned\":23,\"retRate\":98.67},{\"snap\":\"2026-10-20\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"agency\":\"JPM Solutions\",\"total\":258,\"retained\":251,\"new\":3,\"winback\":4,\"churned\":3,\"retRate\":98.82},{\"snap\":\"2026-10-20\",\"agency\":\"KMRA Group\",\"total\":1197,\"retained\":1193,\"new\":3,\"winback\":1,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-10-20\",\"agency\":\"Martell Multi\",\"total\":1050,\"retained\":1042,\"new\":7,\"winback\":1,\"churned\":9,\"retRate\":99.14},{\"snap\":\"2026-10-20\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"agency\":\"Simarova Senior\",\"total\":1490,\"retained\":1490,\"new\":0,\"winback\":0,\"churned\":22,\"retRate\":98.54},{\"snap\":\"2026-10-20\",\"agency\":\"TCS & Associates\",\"total\":840,\"retained\":834,\"new\":0,\"winback\":6,\"churned\":15,\"retRate\":98.23},{\"snap\":\"2026-10-20\",\"agency\":\"Top Tier Health\",\"total\":392,\"retained\":387,\"new\":2,\"winback\":3,\"churned\":5,\"retRate\":98.72},{\"snap\":\"2026-10-20\",\"agency\":\"Unknown\",\"total\":2,\"retained\":0,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-10-27\",\"agency\":\"ALFARY GROUP\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-10-27\",\"agency\":\"AMC Care Group\",\"total\":705,\"retained\":686,\"new\":4,\"winback\":15,\"churned\":21,\"retRate\":97.03},{\"snap\":\"2026-10-27\",\"agency\":\"AllCare Mar\",\"total\":8301,\"retained\":8192,\"new\":57,\"winback\":52,\"churned\":85,\"retRate\":98.97},{\"snap\":\"2026-10-27\",\"agency\":\"Concep Care\",\"total\":4986,\"retained\":4959,\"new\":2,\"winback\":25,\"churned\":85,\"retRate\":98.31},{\"snap\":\"2026-10-27\",\"agency\":\"GW Ins Group\",\"total\":1748,\"retained\":1708,\"new\":21,\"winback\":19,\"churned\":15,\"retRate\":99.13},{\"snap\":\"2026-10-27\",\"agency\":\"Gandhi, Manish\",\"total\":4,\"retained\":4,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":80.0},{\"snap\":\"2026-10-27\",\"agency\":\"JPM Solutions\",\"total\":257,\"retained\":254,\"new\":2,\"winback\":1,\"churned\":4,\"retRate\":98.45},{\"snap\":\"2026-10-27\",\"agency\":\"KMRA Group\",\"total\":1201,\"retained\":1193,\"new\":6,\"winback\":2,\"churned\":4,\"retRate\":99.67},{\"snap\":\"2026-10-27\",\"agency\":\"Martell Multi\",\"total\":1060,\"retained\":1044,\"new\":8,\"winback\":8,\"churned\":6,\"retRate\":99.43},{\"snap\":\"2026-10-27\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"agency\":\"Simarova Senior\",\"total\":1474,\"retained\":1473,\"new\":0,\"winback\":1,\"churned\":17,\"retRate\":98.86},{\"snap\":\"2026-10-27\",\"agency\":\"TCS & Associates\",\"total\":844,\"retained\":832,\"new\":0,\"winback\":12,\"churned\":8,\"retRate\":99.05},{\"snap\":\"2026-10-27\",\"agency\":\"Top Tier Health\",\"total\":397,\"retained\":388,\"new\":7,\"winback\":2,\"churned\":4,\"retRate\":98.98},{\"snap\":\"2026-11-03\",\"agency\":\"AMC Care Group\",\"total\":709,\"retained\":690,\"new\":3,\"winback\":16,\"churned\":15,\"retRate\":97.87},{\"snap\":\"2026-11-03\",\"agency\":\"AllCare Mar\",\"total\":8202,\"retained\":8129,\"new\":29,\"winback\":44,\"churned\":172,\"retRate\":97.93},{\"snap\":\"2026-11-03\",\"agency\":\"Concep Care\",\"total\":4911,\"retained\":4881,\"new\":1,\"winback\":29,\"churned\":105,\"retRate\":97.89},{\"snap\":\"2026-11-03\",\"agency\":\"GW Ins Group\",\"total\":1725,\"retained\":1702,\"new\":18,\"winback\":5,\"churned\":46,\"retRate\":97.37},{\"snap\":\"2026-11-03\",\"agency\":\"Gandhi, Manish\",\"total\":4,\"retained\":4,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"agency\":\"JPM Solutions\",\"total\":260,\"retained\":255,\"new\":1,\"winback\":4,\"churned\":2,\"retRate\":99.22},{\"snap\":\"2026-11-03\",\"agency\":\"KMRA Group\",\"total\":1198,\"retained\":1192,\"new\":3,\"winback\":3,\"churned\":9,\"retRate\":99.25},{\"snap\":\"2026-11-03\",\"agency\":\"Martell Multi\",\"total\":1050,\"retained\":1042,\"new\":4,\"winback\":4,\"churned\":18,\"retRate\":98.3},{\"snap\":\"2026-11-03\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"agency\":\"Simarova Senior\",\"total\":1453,\"retained\":1452,\"new\":0,\"winback\":1,\"churned\":22,\"retRate\":98.51},{\"snap\":\"2026-11-03\",\"agency\":\"TCS & Associates\",\"total\":836,\"retained\":831,\"new\":0,\"winback\":5,\"churned\":13,\"retRate\":98.46},{\"snap\":\"2026-11-03\",\"agency\":\"Top Tier Health\",\"total\":392,\"retained\":387,\"new\":1,\"winback\":4,\"churned\":10,\"retRate\":97.48},{\"snap\":\"2026-11-10\",\"agency\":\"ALFARY GROUP\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-11-10\",\"agency\":\"AMC Care Group\",\"total\":716,\"retained\":694,\"new\":9,\"winback\":13,\"churned\":15,\"retRate\":97.88},{\"snap\":\"2026-11-10\",\"agency\":\"AllCare Mar\",\"total\":8185,\"retained\":8093,\"new\":28,\"winback\":64,\"churned\":109,\"retRate\":98.67},{\"snap\":\"2026-11-10\",\"agency\":\"Concep Care\",\"total\":4882,\"retained\":4847,\"new\":0,\"winback\":35,\"churned\":64,\"retRate\":98.7},{\"snap\":\"2026-11-10\",\"agency\":\"GW Ins Group\",\"total\":1762,\"retained\":1707,\"new\":25,\"winback\":30,\"churned\":18,\"retRate\":98.96},{\"snap\":\"2026-11-10\",\"agency\":\"Gandhi, Manish\",\"total\":4,\"retained\":4,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"agency\":\"JPM Solutions\",\"total\":258,\"retained\":255,\"new\":3,\"winback\":0,\"churned\":5,\"retRate\":98.08},{\"snap\":\"2026-11-10\",\"agency\":\"KMRA Group\",\"total\":1204,\"retained\":1195,\"new\":8,\"winback\":1,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-11-10\",\"agency\":\"Martell Multi\",\"total\":1052,\"retained\":1043,\"new\":2,\"winback\":7,\"churned\":7,\"retRate\":99.33},{\"snap\":\"2026-11-10\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"agency\":\"Simarova Senior\",\"total\":1445,\"retained\":1444,\"new\":0,\"winback\":1,\"churned\":9,\"retRate\":99.38},{\"snap\":\"2026-11-10\",\"agency\":\"TCS & Associates\",\"total\":827,\"retained\":824,\"new\":0,\"winback\":3,\"churned\":12,\"retRate\":98.56},{\"snap\":\"2026-11-10\",\"agency\":\"Top Tier Health\",\"total\":394,\"retained\":382,\"new\":6,\"winback\":6,\"churned\":10,\"retRate\":97.45},{\"snap\":\"2026-11-17\",\"agency\":\"AMC Care Group\",\"total\":717,\"retained\":695,\"new\":5,\"winback\":17,\"churned\":21,\"retRate\":97.07},{\"snap\":\"2026-11-17\",\"agency\":\"AllCare Mar\",\"total\":8231,\"retained\":8094,\"new\":70,\"winback\":67,\"churned\":91,\"retRate\":98.89},{\"snap\":\"2026-11-17\",\"agency\":\"Concep Care\",\"total\":4843,\"retained\":4810,\"new\":0,\"winback\":33,\"churned\":72,\"retRate\":98.53},{\"snap\":\"2026-11-17\",\"agency\":\"GW Ins Group\",\"total\":1804,\"retained\":1745,\"new\":40,\"winback\":19,\"churned\":17,\"retRate\":99.04},{\"snap\":\"2026-11-17\",\"agency\":\"Gandhi, Manish\",\"total\":4,\"retained\":4,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"agency\":\"JPM Solutions\",\"total\":265,\"retained\":256,\"new\":5,\"winback\":4,\"churned\":2,\"retRate\":99.22},{\"snap\":\"2026-11-17\",\"agency\":\"KMRA Group\",\"total\":1208,\"retained\":1194,\"new\":11,\"winback\":3,\"churned\":10,\"retRate\":99.17},{\"snap\":\"2026-11-17\",\"agency\":\"Martell Multi\",\"total\":1066,\"retained\":1046,\"new\":11,\"winback\":9,\"churned\":6,\"retRate\":99.43},{\"snap\":\"2026-11-17\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"agency\":\"Simarova Senior\",\"total\":1441,\"retained\":1439,\"new\":0,\"winback\":2,\"churned\":6,\"retRate\":99.58},{\"snap\":\"2026-11-17\",\"agency\":\"TCS & Associates\",\"total\":823,\"retained\":818,\"new\":0,\"winback\":5,\"churned\":9,\"retRate\":98.91},{\"snap\":\"2026-11-17\",\"agency\":\"Top Tier Health\",\"total\":407,\"retained\":391,\"new\":8,\"winback\":8,\"churned\":3,\"retRate\":99.24},{\"snap\":\"2026-12-01\",\"agency\":\"ALFARY GROUP\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-12-01\",\"agency\":\"AMC Care Group\",\"total\":721,\"retained\":699,\"new\":5,\"winback\":17,\"churned\":18,\"retRate\":97.49},{\"snap\":\"2026-12-01\",\"agency\":\"AllCare Mar\",\"total\":8246,\"retained\":8099,\"new\":87,\"winback\":60,\"churned\":132,\"retRate\":98.4},{\"snap\":\"2026-12-01\",\"agency\":\"Concep Care\",\"total\":4804,\"retained\":4756,\"new\":1,\"winback\":47,\"churned\":87,\"retRate\":98.2},{\"snap\":\"2026-12-01\",\"agency\":\"GW Ins Group\",\"total\":1821,\"retained\":1780,\"new\":30,\"winback\":11,\"churned\":24,\"retRate\":98.67},{\"snap\":\"2026-12-01\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":4,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"agency\":\"JPM Solutions\",\"total\":269,\"retained\":261,\"new\":4,\"winback\":4,\"churned\":4,\"retRate\":98.49},{\"snap\":\"2026-12-01\",\"agency\":\"KMRA Group\",\"total\":1213,\"retained\":1205,\"new\":7,\"winback\":1,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-12-01\",\"agency\":\"Martell Multi\",\"total\":1063,\"retained\":1053,\"new\":6,\"winback\":4,\"churned\":13,\"retRate\":98.78},{\"snap\":\"2026-12-01\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"agency\":\"Simarova Senior\",\"total\":1429,\"retained\":1428,\"new\":0,\"winback\":1,\"churned\":13,\"retRate\":99.1},{\"snap\":\"2026-12-01\",\"agency\":\"TCS & Associates\",\"total\":821,\"retained\":811,\"new\":0,\"winback\":10,\"churned\":12,\"retRate\":98.54},{\"snap\":\"2026-12-01\",\"agency\":\"Top Tier Health\",\"total\":402,\"retained\":399,\"new\":1,\"winback\":2,\"churned\":8,\"retRate\":98.03},{\"snap\":\"2026-12-08\",\"agency\":\"AMC Care Group\",\"total\":715,\"retained\":700,\"new\":0,\"winback\":15,\"churned\":21,\"retRate\":97.09},{\"snap\":\"2026-12-08\",\"agency\":\"AllCare Mar\",\"total\":8205,\"retained\":8132,\"new\":14,\"winback\":59,\"churned\":114,\"retRate\":98.62},{\"snap\":\"2026-12-08\",\"agency\":\"Concep Care\",\"total\":4778,\"retained\":4742,\"new\":0,\"winback\":36,\"churned\":62,\"retRate\":98.71},{\"snap\":\"2026-12-08\",\"agency\":\"GW Ins Group\",\"total\":1806,\"retained\":1796,\"new\":3,\"winback\":7,\"churned\":25,\"retRate\":98.63},{\"snap\":\"2026-12-08\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"agency\":\"JPM Solutions\",\"total\":265,\"retained\":265,\"new\":0,\"winback\":0,\"churned\":4,\"retRate\":98.51},{\"snap\":\"2026-12-08\",\"agency\":\"KMRA Group\",\"total\":1214,\"retained\":1210,\"new\":3,\"winback\":1,\"churned\":3,\"retRate\":99.75},{\"snap\":\"2026-12-08\",\"agency\":\"Martell Multi\",\"total\":1052,\"retained\":1047,\"new\":1,\"winback\":4,\"churned\":16,\"retRate\":98.49},{\"snap\":\"2026-12-08\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"agency\":\"Simarova Senior\",\"total\":1413,\"retained\":1412,\"new\":0,\"winback\":1,\"churned\":17,\"retRate\":98.81},{\"snap\":\"2026-12-08\",\"agency\":\"TCS & Associates\",\"total\":812,\"retained\":804,\"new\":0,\"winback\":8,\"churned\":17,\"retRate\":97.93},{\"snap\":\"2026-12-08\",\"agency\":\"Top Tier Health\",\"total\":404,\"retained\":396,\"new\":1,\"winback\":7,\"churned\":6,\"retRate\":98.51},{\"snap\":\"2026-12-15\",\"agency\":\"AMC Care Group\",\"total\":722,\"retained\":704,\"new\":8,\"winback\":10,\"churned\":11,\"retRate\":98.46},{\"snap\":\"2026-12-15\",\"agency\":\"AllCare Mar\",\"total\":8253,\"retained\":8134,\"new\":69,\"winback\":50,\"churned\":71,\"retRate\":99.13},{\"snap\":\"2026-12-15\",\"agency\":\"Concep Care\",\"total\":4758,\"retained\":4728,\"new\":0,\"winback\":30,\"churned\":50,\"retRate\":98.95},{\"snap\":\"2026-12-15\",\"agency\":\"GW Ins Group\",\"total\":1861,\"retained\":1797,\"new\":48,\"winback\":16,\"churned\":9,\"retRate\":99.5},{\"snap\":\"2026-12-15\",\"agency\":\"Gandhi, Manish\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"agency\":\"JPM Solutions\",\"total\":266,\"retained\":263,\"new\":1,\"winback\":2,\"churned\":2,\"retRate\":99.25},{\"snap\":\"2026-12-15\",\"agency\":\"KMRA Group\",\"total\":1220,\"retained\":1210,\"new\":10,\"winback\":0,\"churned\":4,\"retRate\":99.67},{\"snap\":\"2026-12-15\",\"agency\":\"Martell Multi\",\"total\":1064,\"retained\":1047,\"new\":7,\"winback\":10,\"churned\":5,\"retRate\":99.52},{\"snap\":\"2026-12-15\",\"agency\":\"NextGen Health\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"agency\":\"Origin Insurance\",\"total\":5,\"retained\":5,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"agency\":\"Simarova Senior\",\"total\":1411,\"retained\":1410,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":99.79},{\"snap\":\"2026-12-15\",\"agency\":\"TCS & Associates\",\"total\":807,\"retained\":803,\"new\":0,\"winback\":4,\"churned\":9,\"retRate\":98.89},{\"snap\":\"2026-12-15\",\"agency\":\"Top Tier Health\",\"total\":411,\"retained\":400,\"new\":6,\"winback\":5,\"churned\":4,\"retRate\":99.01}],\"byState\":[{\"snap\":\"2026-05-05\",\"state\":\"AL\",\"total\":131,\"retained\":0,\"new\":131,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"AZ\",\"total\":147,\"retained\":0,\"new\":147,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"CA\",\"total\":54,\"retained\":0,\"new\":54,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"CO\",\"total\":421,\"retained\":0,\"new\":421,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"CT\",\"total\":436,\"retained\":0,\"new\":436,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"DE\",\"total\":279,\"retained\":0,\"new\":279,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"FL\",\"total\":4123,\"retained\":0,\"new\":4123,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"GA\",\"total\":59,\"retained\":0,\"new\":59,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"LA\",\"total\":98,\"retained\":0,\"new\":98,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"MI\",\"total\":103,\"retained\":0,\"new\":103,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"NC\",\"total\":1293,\"retained\":0,\"new\":1293,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"NJ\",\"total\":6521,\"retained\":0,\"new\":6521,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"NY\",\"total\":400,\"retained\":0,\"new\":400,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"OH\",\"total\":378,\"retained\":0,\"new\":378,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"PA\",\"total\":2709,\"retained\":0,\"new\":2709,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"PR\",\"total\":2,\"retained\":0,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"RI\",\"total\":413,\"retained\":0,\"new\":413,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"SC\",\"total\":48,\"retained\":0,\"new\":48,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"TN\",\"total\":40,\"retained\":0,\"new\":40,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"TX\",\"total\":3259,\"retained\":0,\"new\":3259,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"VA\",\"total\":493,\"retained\":0,\"new\":493,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-05\",\"state\":\"WI\",\"total\":6,\"retained\":0,\"new\":6,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-15\",\"state\":\"AL\",\"total\":131,\"retained\":131,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"AZ\",\"total\":148,\"retained\":147,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"CA\",\"total\":54,\"retained\":53,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":98.15},{\"snap\":\"2026-05-15\",\"state\":\"CO\",\"total\":420,\"retained\":416,\"new\":4,\"winback\":0,\"churned\":5,\"retRate\":98.81},{\"snap\":\"2026-05-15\",\"state\":\"CT\",\"total\":443,\"retained\":432,\"new\":11,\"winback\":0,\"churned\":4,\"retRate\":99.08},{\"snap\":\"2026-05-15\",\"state\":\"DE\",\"total\":276,\"retained\":276,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":98.92},{\"snap\":\"2026-05-15\",\"state\":\"FL\",\"total\":4111,\"retained\":4081,\"new\":30,\"winback\":0,\"churned\":42,\"retRate\":98.98},{\"snap\":\"2026-05-15\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"LA\",\"total\":98,\"retained\":98,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"MI\",\"total\":108,\"retained\":102,\"new\":6,\"winback\":0,\"churned\":1,\"retRate\":99.03},{\"snap\":\"2026-05-15\",\"state\":\"NC\",\"total\":1290,\"retained\":1276,\"new\":14,\"winback\":0,\"churned\":17,\"retRate\":98.69},{\"snap\":\"2026-05-15\",\"state\":\"NJ\",\"total\":6626,\"retained\":6457,\"new\":169,\"winback\":0,\"churned\":64,\"retRate\":99.02},{\"snap\":\"2026-05-15\",\"state\":\"NY\",\"total\":401,\"retained\":396,\"new\":5,\"winback\":0,\"churned\":4,\"retRate\":99.0},{\"snap\":\"2026-05-15\",\"state\":\"OH\",\"total\":379,\"retained\":375,\"new\":4,\"winback\":0,\"churned\":3,\"retRate\":99.21},{\"snap\":\"2026-05-15\",\"state\":\"PA\",\"total\":2724,\"retained\":2696,\"new\":28,\"winback\":0,\"churned\":13,\"retRate\":99.52},{\"snap\":\"2026-05-15\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"RI\",\"total\":414,\"retained\":407,\"new\":7,\"winback\":0,\"churned\":6,\"retRate\":98.55},{\"snap\":\"2026-05-15\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"TN\",\"total\":41,\"retained\":40,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-15\",\"state\":\"TX\",\"total\":3262,\"retained\":3231,\"new\":31,\"winback\":0,\"churned\":28,\"retRate\":99.14},{\"snap\":\"2026-05-15\",\"state\":\"VA\",\"total\":496,\"retained\":491,\"new\":5,\"winback\":0,\"churned\":2,\"retRate\":99.59},{\"snap\":\"2026-05-15\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"AL\",\"total\":132,\"retained\":131,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"AZ\",\"total\":149,\"retained\":148,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"CA\",\"total\":54,\"retained\":54,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"CO\",\"total\":420,\"retained\":420,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"CT\",\"total\":449,\"retained\":442,\"new\":7,\"winback\":0,\"churned\":1,\"retRate\":99.77},{\"snap\":\"2026-05-19\",\"state\":\"DE\",\"total\":276,\"retained\":276,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"FL\",\"total\":4121,\"retained\":4104,\"new\":12,\"winback\":5,\"churned\":7,\"retRate\":99.83},{\"snap\":\"2026-05-19\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"LA\",\"total\":98,\"retained\":98,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"MA\",\"total\":2,\"retained\":0,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-19\",\"state\":\"MI\",\"total\":108,\"retained\":108,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"NC\",\"total\":1295,\"retained\":1288,\"new\":7,\"winback\":0,\"churned\":2,\"retRate\":99.84},{\"snap\":\"2026-05-19\",\"state\":\"NJ\",\"total\":6645,\"retained\":6619,\"new\":21,\"winback\":5,\"churned\":7,\"retRate\":99.89},{\"snap\":\"2026-05-19\",\"state\":\"NM\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-19\",\"state\":\"NY\",\"total\":403,\"retained\":401,\"new\":1,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"OH\",\"total\":380,\"retained\":379,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"PA\",\"total\":2727,\"retained\":2722,\"new\":5,\"winback\":0,\"churned\":2,\"retRate\":99.93},{\"snap\":\"2026-05-19\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"RI\",\"total\":414,\"retained\":413,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-05-19\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"TN\",\"total\":42,\"retained\":41,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"TX\",\"total\":3265,\"retained\":3256,\"new\":8,\"winback\":1,\"churned\":6,\"retRate\":99.82},{\"snap\":\"2026-05-19\",\"state\":\"VA\",\"total\":496,\"retained\":496,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-19\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"AL\",\"total\":132,\"retained\":132,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"AZ\",\"total\":150,\"retained\":149,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"CA\",\"total\":54,\"retained\":54,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"CO\",\"total\":425,\"retained\":420,\"new\":5,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"CT\",\"total\":450,\"retained\":448,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.78},{\"snap\":\"2026-05-26\",\"state\":\"DE\",\"total\":277,\"retained\":276,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"FL\",\"total\":4126,\"retained\":4116,\"new\":8,\"winback\":2,\"churned\":5,\"retRate\":99.88},{\"snap\":\"2026-05-26\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"LA\",\"total\":98,\"retained\":98,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"MA\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":50.0},{\"snap\":\"2026-05-26\",\"state\":\"MD\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-05-26\",\"state\":\"MI\",\"total\":109,\"retained\":108,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"NC\",\"total\":1298,\"retained\":1293,\"new\":4,\"winback\":1,\"churned\":2,\"retRate\":99.85},{\"snap\":\"2026-05-26\",\"state\":\"NJ\",\"total\":6665,\"retained\":6630,\"new\":32,\"winback\":3,\"churned\":15,\"retRate\":99.77},{\"snap\":\"2026-05-26\",\"state\":\"NM\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"NY\",\"total\":406,\"retained\":403,\"new\":3,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"OH\",\"total\":380,\"retained\":379,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-05-26\",\"state\":\"PA\",\"total\":2725,\"retained\":2722,\"new\":3,\"winback\":0,\"churned\":5,\"retRate\":99.82},{\"snap\":\"2026-05-26\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"RI\",\"total\":415,\"retained\":414,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"TN\",\"total\":42,\"retained\":42,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-05-26\",\"state\":\"TX\",\"total\":3265,\"retained\":3258,\"new\":6,\"winback\":1,\"churned\":7,\"retRate\":99.79},{\"snap\":\"2026-05-26\",\"state\":\"VA\",\"total\":495,\"retained\":494,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":99.6},{\"snap\":\"2026-05-26\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"AL\",\"total\":131,\"retained\":131,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.24},{\"snap\":\"2026-06-02\",\"state\":\"AZ\",\"total\":147,\"retained\":147,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":98.0},{\"snap\":\"2026-06-02\",\"state\":\"CA\",\"total\":53,\"retained\":53,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.15},{\"snap\":\"2026-06-02\",\"state\":\"CO\",\"total\":418,\"retained\":418,\"new\":0,\"winback\":0,\"churned\":7,\"retRate\":98.35},{\"snap\":\"2026-06-02\",\"state\":\"CT\",\"total\":442,\"retained\":440,\"new\":0,\"winback\":2,\"churned\":10,\"retRate\":97.78},{\"snap\":\"2026-06-02\",\"state\":\"DE\",\"total\":276,\"retained\":276,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.64},{\"snap\":\"2026-06-02\",\"state\":\"FL\",\"total\":4083,\"retained\":4080,\"new\":0,\"winback\":3,\"churned\":46,\"retRate\":98.89},{\"snap\":\"2026-06-02\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"LA\",\"total\":98,\"retained\":98,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"MA\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"MD\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"MI\",\"total\":109,\"retained\":109,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"NC\",\"total\":1283,\"retained\":1281,\"new\":0,\"winback\":2,\"churned\":17,\"retRate\":98.69},{\"snap\":\"2026-06-02\",\"state\":\"NJ\",\"total\":6589,\"retained\":6573,\"new\":1,\"winback\":15,\"churned\":92,\"retRate\":98.62},{\"snap\":\"2026-06-02\",\"state\":\"NM\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"NY\",\"total\":401,\"retained\":401,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":98.77},{\"snap\":\"2026-06-02\",\"state\":\"OH\",\"total\":378,\"retained\":378,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.47},{\"snap\":\"2026-06-02\",\"state\":\"PA\",\"total\":2710,\"retained\":2707,\"new\":0,\"winback\":3,\"churned\":18,\"retRate\":99.34},{\"snap\":\"2026-06-02\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"RI\",\"total\":413,\"retained\":413,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-06-02\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-02\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.62},{\"snap\":\"2026-06-02\",\"state\":\"TX\",\"total\":3248,\"retained\":3241,\"new\":0,\"winback\":7,\"churned\":24,\"retRate\":99.26},{\"snap\":\"2026-06-02\",\"state\":\"VA\",\"total\":490,\"retained\":489,\"new\":0,\"winback\":1,\"churned\":6,\"retRate\":98.79},{\"snap\":\"2026-06-02\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"AL\",\"total\":131,\"retained\":130,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.24},{\"snap\":\"2026-06-09\",\"state\":\"AZ\",\"total\":146,\"retained\":144,\"new\":0,\"winback\":2,\"churned\":3,\"retRate\":97.96},{\"snap\":\"2026-06-09\",\"state\":\"CA\",\"total\":53,\"retained\":53,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"CO\",\"total\":423,\"retained\":415,\"new\":2,\"winback\":6,\"churned\":3,\"retRate\":99.28},{\"snap\":\"2026-06-09\",\"state\":\"CT\",\"total\":448,\"retained\":436,\"new\":3,\"winback\":9,\"churned\":6,\"retRate\":98.64},{\"snap\":\"2026-06-09\",\"state\":\"DE\",\"total\":273,\"retained\":272,\"new\":0,\"winback\":1,\"churned\":4,\"retRate\":98.55},{\"snap\":\"2026-06-09\",\"state\":\"FL\",\"total\":4081,\"retained\":4033,\"new\":8,\"winback\":40,\"churned\":50,\"retRate\":98.78},{\"snap\":\"2026-06-09\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"LA\",\"total\":97,\"retained\":97,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.98},{\"snap\":\"2026-06-09\",\"state\":\"MD\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":0.0},{\"snap\":\"2026-06-09\",\"state\":\"MI\",\"total\":108,\"retained\":108,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.08},{\"snap\":\"2026-06-09\",\"state\":\"NC\",\"total\":1286,\"retained\":1270,\"new\":4,\"winback\":12,\"churned\":13,\"retRate\":98.99},{\"snap\":\"2026-06-09\",\"state\":\"NJ\",\"total\":6634,\"retained\":6506,\"new\":58,\"winback\":70,\"churned\":83,\"retRate\":98.74},{\"snap\":\"2026-06-09\",\"state\":\"NY\",\"total\":402,\"retained\":397,\"new\":1,\"winback\":4,\"churned\":4,\"retRate\":99.0},{\"snap\":\"2026-06-09\",\"state\":\"OH\",\"total\":377,\"retained\":373,\"new\":1,\"winback\":3,\"churned\":5,\"retRate\":98.68},{\"snap\":\"2026-06-09\",\"state\":\"PA\",\"total\":2724,\"retained\":2687,\"new\":20,\"winback\":17,\"churned\":23,\"retRate\":99.15},{\"snap\":\"2026-06-09\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"RI\",\"total\":416,\"retained\":411,\"new\":4,\"winback\":1,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-06-09\",\"state\":\"SC\",\"total\":49,\"retained\":48,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-09\",\"state\":\"TX\",\"total\":3237,\"retained\":3212,\"new\":6,\"winback\":19,\"churned\":36,\"retRate\":98.89},{\"snap\":\"2026-06-09\",\"state\":\"VA\",\"total\":486,\"retained\":480,\"new\":2,\"winback\":4,\"churned\":10,\"retRate\":97.96},{\"snap\":\"2026-06-09\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"AL\",\"total\":130,\"retained\":130,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.24},{\"snap\":\"2026-06-23\",\"state\":\"AZ\",\"total\":147,\"retained\":145,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.32},{\"snap\":\"2026-06-23\",\"state\":\"CA\",\"total\":53,\"retained\":53,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"CO\",\"total\":427,\"retained\":422,\"new\":5,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-06-23\",\"state\":\"CT\",\"total\":449,\"retained\":447,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.78},{\"snap\":\"2026-06-23\",\"state\":\"DE\",\"total\":274,\"retained\":273,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"FL\",\"total\":4101,\"retained\":4074,\"new\":21,\"winback\":6,\"churned\":7,\"retRate\":99.83},{\"snap\":\"2026-06-23\",\"state\":\"GA\",\"total\":60,\"retained\":59,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"KS\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-06-23\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.97},{\"snap\":\"2026-06-23\",\"state\":\"MA\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-06-23\",\"state\":\"MD\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"MI\",\"total\":108,\"retained\":107,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.07},{\"snap\":\"2026-06-23\",\"state\":\"NC\",\"total\":1289,\"retained\":1282,\"new\":7,\"winback\":0,\"churned\":4,\"retRate\":99.69},{\"snap\":\"2026-06-23\",\"state\":\"NJ\",\"total\":6681,\"retained\":6605,\"new\":68,\"winback\":8,\"churned\":29,\"retRate\":99.56},{\"snap\":\"2026-06-23\",\"state\":\"NY\",\"total\":405,\"retained\":402,\"new\":2,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"OH\",\"total\":378,\"retained\":376,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.73},{\"snap\":\"2026-06-23\",\"state\":\"PA\",\"total\":2731,\"retained\":2715,\"new\":14,\"winback\":2,\"churned\":9,\"retRate\":99.67},{\"snap\":\"2026-06-23\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"RI\",\"total\":416,\"retained\":415,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-06-23\",\"state\":\"SC\",\"total\":49,\"retained\":48,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":97.96},{\"snap\":\"2026-06-23\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-23\",\"state\":\"TX\",\"total\":3242,\"retained\":3227,\"new\":11,\"winback\":4,\"churned\":10,\"retRate\":99.69},{\"snap\":\"2026-06-23\",\"state\":\"VA\",\"total\":495,\"retained\":485,\"new\":8,\"winback\":2,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-06-23\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"AL\",\"total\":129,\"retained\":129,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.23},{\"snap\":\"2026-06-30\",\"state\":\"AZ\",\"total\":146,\"retained\":146,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.32},{\"snap\":\"2026-06-30\",\"state\":\"CA\",\"total\":53,\"retained\":53,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"CO\",\"total\":426,\"retained\":426,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.77},{\"snap\":\"2026-06-30\",\"state\":\"CT\",\"total\":448,\"retained\":448,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.78},{\"snap\":\"2026-06-30\",\"state\":\"DE\",\"total\":273,\"retained\":273,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.64},{\"snap\":\"2026-06-30\",\"state\":\"FL\",\"total\":4087,\"retained\":4086,\"new\":0,\"winback\":1,\"churned\":15,\"retRate\":99.63},{\"snap\":\"2026-06-30\",\"state\":\"GA\",\"total\":60,\"retained\":60,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"KS\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"MA\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"MD\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"MI\",\"total\":107,\"retained\":107,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.07},{\"snap\":\"2026-06-30\",\"state\":\"NC\",\"total\":1288,\"retained\":1286,\"new\":2,\"winback\":0,\"churned\":3,\"retRate\":99.77},{\"snap\":\"2026-06-30\",\"state\":\"NJ\",\"total\":6670,\"retained\":6667,\"new\":1,\"winback\":2,\"churned\":14,\"retRate\":99.79},{\"snap\":\"2026-06-30\",\"state\":\"NY\",\"total\":405,\"retained\":405,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"OH\",\"total\":377,\"retained\":377,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-06-30\",\"state\":\"PA\",\"total\":2724,\"retained\":2724,\"new\":0,\"winback\":0,\"churned\":7,\"retRate\":99.74},{\"snap\":\"2026-06-30\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"RI\",\"total\":417,\"retained\":416,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"SC\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-06-30\",\"state\":\"TX\",\"total\":3234,\"retained\":3232,\"new\":1,\"winback\":1,\"churned\":10,\"retRate\":99.69},{\"snap\":\"2026-06-30\",\"state\":\"VA\",\"total\":494,\"retained\":493,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":99.6},{\"snap\":\"2026-06-30\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.22},{\"snap\":\"2026-07-07\",\"state\":\"AZ\",\"total\":135,\"retained\":135,\"new\":0,\"winback\":0,\"churned\":11,\"retRate\":92.47},{\"snap\":\"2026-07-07\",\"state\":\"CA\",\"total\":52,\"retained\":52,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.11},{\"snap\":\"2026-07-07\",\"state\":\"CO\",\"total\":419,\"retained\":419,\"new\":0,\"winback\":0,\"churned\":7,\"retRate\":98.36},{\"snap\":\"2026-07-07\",\"state\":\"CT\",\"total\":442,\"retained\":442,\"new\":0,\"winback\":0,\"churned\":6,\"retRate\":98.66},{\"snap\":\"2026-07-07\",\"state\":\"DE\",\"total\":269,\"retained\":268,\"new\":1,\"winback\":0,\"churned\":5,\"retRate\":98.17},{\"snap\":\"2026-07-07\",\"state\":\"FL\",\"total\":4049,\"retained\":4047,\"new\":2,\"winback\":0,\"churned\":40,\"retRate\":99.02},{\"snap\":\"2026-07-07\",\"state\":\"GA\",\"total\":59,\"retained\":59,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.33},{\"snap\":\"2026-07-07\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"state\":\"MI\",\"total\":104,\"retained\":104,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":97.2},{\"snap\":\"2026-07-07\",\"state\":\"NC\",\"total\":1278,\"retained\":1277,\"new\":1,\"winback\":0,\"churned\":11,\"retRate\":99.15},{\"snap\":\"2026-07-07\",\"state\":\"NJ\",\"total\":6600,\"retained\":6591,\"new\":7,\"winback\":2,\"churned\":79,\"retRate\":98.82},{\"snap\":\"2026-07-07\",\"state\":\"NY\",\"total\":400,\"retained\":400,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":98.77},{\"snap\":\"2026-07-07\",\"state\":\"OH\",\"total\":365,\"retained\":365,\"new\":0,\"winback\":0,\"churned\":12,\"retRate\":96.82},{\"snap\":\"2026-07-07\",\"state\":\"PA\",\"total\":2703,\"retained\":2702,\"new\":1,\"winback\":0,\"churned\":22,\"retRate\":99.19},{\"snap\":\"2026-07-07\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"state\":\"RI\",\"total\":415,\"retained\":415,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-07-07\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.96},{\"snap\":\"2026-07-07\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-07\",\"state\":\"TX\",\"total\":3202,\"retained\":3200,\"new\":1,\"winback\":1,\"churned\":34,\"retRate\":98.95},{\"snap\":\"2026-07-07\",\"state\":\"VA\",\"total\":484,\"retained\":484,\"new\":0,\"winback\":0,\"churned\":10,\"retRate\":97.98},{\"snap\":\"2026-07-07\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"AZ\",\"total\":136,\"retained\":134,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.26},{\"snap\":\"2026-07-14\",\"state\":\"CA\",\"total\":52,\"retained\":52,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"CO\",\"total\":419,\"retained\":419,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"CT\",\"total\":471,\"retained\":440,\"new\":30,\"winback\":1,\"churned\":2,\"retRate\":99.55},{\"snap\":\"2026-07-14\",\"state\":\"DE\",\"total\":269,\"retained\":269,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"FL\",\"total\":4045,\"retained\":4035,\"new\":6,\"winback\":4,\"churned\":14,\"retRate\":99.65},{\"snap\":\"2026-07-14\",\"state\":\"GA\",\"total\":58,\"retained\":56,\"new\":2,\"winback\":0,\"churned\":3,\"retRate\":94.92},{\"snap\":\"2026-07-14\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"MI\",\"total\":103,\"retained\":103,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.04},{\"snap\":\"2026-07-14\",\"state\":\"NC\",\"total\":1275,\"retained\":1272,\"new\":2,\"winback\":1,\"churned\":6,\"retRate\":99.53},{\"snap\":\"2026-07-14\",\"state\":\"NJ\",\"total\":6684,\"retained\":6583,\"new\":87,\"winback\":14,\"churned\":17,\"retRate\":99.74},{\"snap\":\"2026-07-14\",\"state\":\"NY\",\"total\":403,\"retained\":399,\"new\":4,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-07-14\",\"state\":\"OH\",\"total\":366,\"retained\":364,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.73},{\"snap\":\"2026-07-14\",\"state\":\"OK\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-07-14\",\"state\":\"PA\",\"total\":2707,\"retained\":2700,\"new\":6,\"winback\":1,\"churned\":3,\"retRate\":99.89},{\"snap\":\"2026-07-14\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"RI\",\"total\":419,\"retained\":415,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"SC\",\"total\":50,\"retained\":48,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-14\",\"state\":\"TX\",\"total\":3214,\"retained\":3196,\"new\":12,\"winback\":6,\"churned\":6,\"retRate\":99.81},{\"snap\":\"2026-07-14\",\"state\":\"VA\",\"total\":489,\"retained\":483,\"new\":6,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-07-14\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"AZ\",\"total\":135,\"retained\":135,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.26},{\"snap\":\"2026-07-21\",\"state\":\"CA\",\"total\":52,\"retained\":52,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"CO\",\"total\":420,\"retained\":419,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"CT\",\"total\":471,\"retained\":471,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"DE\",\"total\":269,\"retained\":269,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"FL\",\"total\":4045,\"retained\":4042,\"new\":1,\"winback\":2,\"churned\":3,\"retRate\":99.93},{\"snap\":\"2026-07-21\",\"state\":\"GA\",\"total\":58,\"retained\":58,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"MI\",\"total\":103,\"retained\":103,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"NC\",\"total\":1271,\"retained\":1271,\"new\":0,\"winback\":0,\"churned\":4,\"retRate\":99.69},{\"snap\":\"2026-07-21\",\"state\":\"NJ\",\"total\":6677,\"retained\":6674,\"new\":2,\"winback\":1,\"churned\":10,\"retRate\":99.85},{\"snap\":\"2026-07-21\",\"state\":\"NY\",\"total\":401,\"retained\":401,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.5},{\"snap\":\"2026-07-21\",\"state\":\"OH\",\"total\":366,\"retained\":366,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"OK\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"PA\",\"total\":2705,\"retained\":2704,\"new\":1,\"winback\":0,\"churned\":3,\"retRate\":99.89},{\"snap\":\"2026-07-21\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"RI\",\"total\":419,\"retained\":419,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"SC\",\"total\":50,\"retained\":50,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"TX\",\"total\":3212,\"retained\":3212,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.94},{\"snap\":\"2026-07-21\",\"state\":\"VA\",\"total\":490,\"retained\":489,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-21\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"AZ\",\"total\":135,\"retained\":135,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"CA\",\"total\":51,\"retained\":51,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.08},{\"snap\":\"2026-07-28\",\"state\":\"CO\",\"total\":418,\"retained\":418,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-07-28\",\"state\":\"CT\",\"total\":474,\"retained\":470,\"new\":2,\"winback\":2,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-07-28\",\"state\":\"DE\",\"total\":269,\"retained\":268,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.63},{\"snap\":\"2026-07-28\",\"state\":\"FL\",\"total\":4041,\"retained\":4029,\"new\":3,\"winback\":9,\"churned\":16,\"retRate\":99.6},{\"snap\":\"2026-07-28\",\"state\":\"GA\",\"total\":58,\"retained\":58,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"MI\",\"total\":104,\"retained\":103,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"NC\",\"total\":1272,\"retained\":1266,\"new\":3,\"winback\":3,\"churned\":5,\"retRate\":99.61},{\"snap\":\"2026-07-28\",\"state\":\"NJ\",\"total\":6704,\"retained\":6626,\"new\":62,\"winback\":16,\"churned\":51,\"retRate\":99.24},{\"snap\":\"2026-07-28\",\"state\":\"NY\",\"total\":401,\"retained\":400,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-07-28\",\"state\":\"OH\",\"total\":365,\"retained\":365,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.73},{\"snap\":\"2026-07-28\",\"state\":\"OK\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"PA\",\"total\":2706,\"retained\":2696,\"new\":7,\"winback\":3,\"churned\":9,\"retRate\":99.67},{\"snap\":\"2026-07-28\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"RI\",\"total\":419,\"retained\":419,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"SC\",\"total\":50,\"retained\":50,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"TX\",\"total\":3220,\"retained\":3200,\"new\":9,\"winback\":11,\"churned\":12,\"retRate\":99.63},{\"snap\":\"2026-07-28\",\"state\":\"VA\",\"total\":490,\"retained\":490,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-07-28\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"state\":\"AL\",\"total\":128,\"retained\":126,\"new\":2,\"winback\":0,\"churned\":2,\"retRate\":98.44},{\"snap\":\"2026-08-11\",\"state\":\"AZ\",\"total\":134,\"retained\":133,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":98.52},{\"snap\":\"2026-08-11\",\"state\":\"CA\",\"total\":50,\"retained\":50,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.04},{\"snap\":\"2026-08-11\",\"state\":\"CO\",\"total\":411,\"retained\":411,\"new\":0,\"winback\":0,\"churned\":7,\"retRate\":98.33},{\"snap\":\"2026-08-11\",\"state\":\"CT\",\"total\":474,\"retained\":470,\"new\":4,\"winback\":0,\"churned\":4,\"retRate\":99.16},{\"snap\":\"2026-08-11\",\"state\":\"DE\",\"total\":269,\"retained\":268,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.63},{\"snap\":\"2026-08-11\",\"state\":\"FL\",\"total\":4008,\"retained\":3994,\"new\":10,\"winback\":4,\"churned\":47,\"retRate\":98.84},{\"snap\":\"2026-08-11\",\"state\":\"GA\",\"total\":57,\"retained\":57,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.28},{\"snap\":\"2026-08-11\",\"state\":\"LA\",\"total\":95,\"retained\":95,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.96},{\"snap\":\"2026-08-11\",\"state\":\"MI\",\"total\":102,\"retained\":102,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.08},{\"snap\":\"2026-08-11\",\"state\":\"NC\",\"total\":1254,\"retained\":1251,\"new\":2,\"winback\":1,\"churned\":21,\"retRate\":98.35},{\"snap\":\"2026-08-11\",\"state\":\"NJ\",\"total\":6680,\"retained\":6635,\"new\":36,\"winback\":9,\"churned\":69,\"retRate\":98.97},{\"snap\":\"2026-08-11\",\"state\":\"NY\",\"total\":397,\"retained\":395,\"new\":2,\"winback\":0,\"churned\":6,\"retRate\":98.5},{\"snap\":\"2026-08-11\",\"state\":\"OH\",\"total\":358,\"retained\":358,\"new\":0,\"winback\":0,\"churned\":7,\"retRate\":98.08},{\"snap\":\"2026-08-11\",\"state\":\"PA\",\"total\":2690,\"retained\":2678,\"new\":10,\"winback\":2,\"churned\":28,\"retRate\":98.97},{\"snap\":\"2026-08-11\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"state\":\"RI\",\"total\":418,\"retained\":417,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-08-11\",\"state\":\"SC\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.0},{\"snap\":\"2026-08-11\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-11\",\"state\":\"TX\",\"total\":3189,\"retained\":3185,\"new\":3,\"winback\":1,\"churned\":35,\"retRate\":98.91},{\"snap\":\"2026-08-11\",\"state\":\"VA\",\"total\":485,\"retained\":484,\"new\":1,\"winback\":0,\"churned\":6,\"retRate\":98.78},{\"snap\":\"2026-08-11\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"AZ\",\"total\":132,\"retained\":132,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.51},{\"snap\":\"2026-08-18\",\"state\":\"CA\",\"total\":51,\"retained\":50,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"CO\",\"total\":412,\"retained\":410,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-08-18\",\"state\":\"CT\",\"total\":473,\"retained\":472,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-08-18\",\"state\":\"DE\",\"total\":268,\"retained\":268,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.63},{\"snap\":\"2026-08-18\",\"state\":\"FL\",\"total\":4017,\"retained\":4004,\"new\":2,\"winback\":11,\"churned\":4,\"retRate\":99.9},{\"snap\":\"2026-08-18\",\"state\":\"GA\",\"total\":60,\"retained\":57,\"new\":3,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"LA\",\"total\":97,\"retained\":95,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"ME\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-08-18\",\"state\":\"MI\",\"total\":102,\"retained\":102,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"MN\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-08-18\",\"state\":\"NC\",\"total\":1259,\"retained\":1250,\"new\":6,\"winback\":3,\"churned\":4,\"retRate\":99.68},{\"snap\":\"2026-08-18\",\"state\":\"NJ\",\"total\":6729,\"retained\":6661,\"new\":26,\"winback\":42,\"churned\":19,\"retRate\":99.72},{\"snap\":\"2026-08-18\",\"state\":\"NV\",\"total\":2,\"retained\":0,\"new\":2,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-08-18\",\"state\":\"NY\",\"total\":397,\"retained\":395,\"new\":1,\"winback\":1,\"churned\":2,\"retRate\":99.5},{\"snap\":\"2026-08-18\",\"state\":\"OH\",\"total\":359,\"retained\":358,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"PA\",\"total\":2697,\"retained\":2689,\"new\":7,\"winback\":1,\"churned\":1,\"retRate\":99.96},{\"snap\":\"2026-08-18\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"RI\",\"total\":417,\"retained\":417,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-08-18\",\"state\":\"SC\",\"total\":50,\"retained\":49,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-18\",\"state\":\"TX\",\"total\":3194,\"retained\":3181,\"new\":3,\"winback\":10,\"churned\":8,\"retRate\":99.75},{\"snap\":\"2026-08-18\",\"state\":\"VA\",\"total\":485,\"retained\":483,\"new\":2,\"winback\":0,\"churned\":2,\"retRate\":99.59},{\"snap\":\"2026-08-18\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"AZ\",\"total\":133,\"retained\":132,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"CA\",\"total\":51,\"retained\":51,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"CO\",\"total\":412,\"retained\":412,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"CT\",\"total\":475,\"retained\":472,\"new\":1,\"winback\":2,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-08-25\",\"state\":\"DE\",\"total\":269,\"retained\":268,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"FL\",\"total\":3996,\"retained\":3989,\"new\":2,\"winback\":5,\"churned\":28,\"retRate\":99.3},{\"snap\":\"2026-08-25\",\"state\":\"GA\",\"total\":59,\"retained\":58,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":96.67},{\"snap\":\"2026-08-25\",\"state\":\"LA\",\"total\":96,\"retained\":96,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.97},{\"snap\":\"2026-08-25\",\"state\":\"MI\",\"total\":103,\"retained\":101,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.02},{\"snap\":\"2026-08-25\",\"state\":\"MN\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"NC\",\"total\":1260,\"retained\":1256,\"new\":2,\"winback\":2,\"churned\":3,\"retRate\":99.76},{\"snap\":\"2026-08-25\",\"state\":\"NJ\",\"total\":6739,\"retained\":6710,\"new\":22,\"winback\":7,\"churned\":19,\"retRate\":99.72},{\"snap\":\"2026-08-25\",\"state\":\"NY\",\"total\":396,\"retained\":396,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-08-25\",\"state\":\"OH\",\"total\":357,\"retained\":357,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.44},{\"snap\":\"2026-08-25\",\"state\":\"PA\",\"total\":2700,\"retained\":2692,\"new\":6,\"winback\":2,\"churned\":5,\"retRate\":99.81},{\"snap\":\"2026-08-25\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"RI\",\"total\":417,\"retained\":417,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"SC\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.0},{\"snap\":\"2026-08-25\",\"state\":\"TN\",\"total\":41,\"retained\":41,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-08-25\",\"state\":\"TX\",\"total\":3192,\"retained\":3191,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":99.91},{\"snap\":\"2026-08-25\",\"state\":\"VA\",\"total\":484,\"retained\":483,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":99.59},{\"snap\":\"2026-08-25\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"state\":\"AZ\",\"total\":132,\"retained\":130,\"new\":1,\"winback\":1,\"churned\":3,\"retRate\":97.74},{\"snap\":\"2026-09-01\",\"state\":\"CA\",\"total\":51,\"retained\":51,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"state\":\"CO\",\"total\":406,\"retained\":406,\"new\":0,\"winback\":0,\"churned\":6,\"retRate\":98.54},{\"snap\":\"2026-09-01\",\"state\":\"CT\",\"total\":474,\"retained\":473,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-09-01\",\"state\":\"DE\",\"total\":267,\"retained\":267,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.26},{\"snap\":\"2026-09-01\",\"state\":\"FL\",\"total\":3967,\"retained\":3943,\"new\":2,\"winback\":22,\"churned\":53,\"retRate\":98.67},{\"snap\":\"2026-09-01\",\"state\":\"GA\",\"total\":59,\"retained\":58,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":98.31},{\"snap\":\"2026-09-01\",\"state\":\"LA\",\"total\":95,\"retained\":95,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.96},{\"snap\":\"2026-09-01\",\"state\":\"ME\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-09-01\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":97.09},{\"snap\":\"2026-09-01\",\"state\":\"NC\",\"total\":1245,\"retained\":1244,\"new\":1,\"winback\":0,\"churned\":16,\"retRate\":98.73},{\"snap\":\"2026-09-01\",\"state\":\"NJ\",\"total\":6694,\"retained\":6668,\"new\":11,\"winback\":15,\"churned\":71,\"retRate\":98.95},{\"snap\":\"2026-09-01\",\"state\":\"NV\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-09-01\",\"state\":\"NY\",\"total\":394,\"retained\":393,\"new\":1,\"winback\":0,\"churned\":3,\"retRate\":99.24},{\"snap\":\"2026-09-01\",\"state\":\"OH\",\"total\":357,\"retained\":354,\"new\":1,\"winback\":2,\"churned\":3,\"retRate\":99.16},{\"snap\":\"2026-09-01\",\"state\":\"PA\",\"total\":2686,\"retained\":2681,\"new\":3,\"winback\":2,\"churned\":19,\"retRate\":99.3},{\"snap\":\"2026-09-01\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-01\",\"state\":\"RI\",\"total\":416,\"retained\":416,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-09-01\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.96},{\"snap\":\"2026-09-01\",\"state\":\"TN\",\"total\":40,\"retained\":40,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.56},{\"snap\":\"2026-09-01\",\"state\":\"TX\",\"total\":3144,\"retained\":3142,\"new\":0,\"winback\":2,\"churned\":50,\"retRate\":98.43},{\"snap\":\"2026-09-01\",\"state\":\"VA\",\"total\":481,\"retained\":480,\"new\":1,\"winback\":0,\"churned\":4,\"retRate\":99.17},{\"snap\":\"2026-09-01\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"AL\",\"total\":128,\"retained\":128,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"AZ\",\"total\":132,\"retained\":130,\"new\":2,\"winback\":0,\"churned\":2,\"retRate\":98.48},{\"snap\":\"2026-09-09\",\"state\":\"CA\",\"total\":50,\"retained\":50,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.04},{\"snap\":\"2026-09-09\",\"state\":\"CO\",\"total\":413,\"retained\":404,\"new\":0,\"winback\":9,\"churned\":2,\"retRate\":99.51},{\"snap\":\"2026-09-09\",\"state\":\"CT\",\"total\":474,\"retained\":471,\"new\":1,\"winback\":2,\"churned\":3,\"retRate\":99.37},{\"snap\":\"2026-09-09\",\"state\":\"DE\",\"total\":266,\"retained\":266,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.63},{\"snap\":\"2026-09-09\",\"state\":\"FL\",\"total\":3953,\"retained\":3941,\"new\":5,\"winback\":7,\"churned\":26,\"retRate\":99.34},{\"snap\":\"2026-09-09\",\"state\":\"GA\",\"total\":59,\"retained\":58,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":98.31},{\"snap\":\"2026-09-09\",\"state\":\"LA\",\"total\":93,\"retained\":92,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":96.84},{\"snap\":\"2026-09-09\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"MI\",\"total\":99,\"retained\":99,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.02},{\"snap\":\"2026-09-09\",\"state\":\"NC\",\"total\":1246,\"retained\":1239,\"new\":2,\"winback\":5,\"churned\":6,\"retRate\":99.52},{\"snap\":\"2026-09-09\",\"state\":\"NJ\",\"total\":6694,\"retained\":6650,\"new\":29,\"winback\":15,\"churned\":44,\"retRate\":99.34},{\"snap\":\"2026-09-09\",\"state\":\"NV\",\"total\":2,\"retained\":1,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"NY\",\"total\":394,\"retained\":393,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-09-09\",\"state\":\"OH\",\"total\":353,\"retained\":352,\"new\":0,\"winback\":1,\"churned\":5,\"retRate\":98.6},{\"snap\":\"2026-09-09\",\"state\":\"PA\",\"total\":2678,\"retained\":2676,\"new\":2,\"winback\":0,\"churned\":10,\"retRate\":99.63},{\"snap\":\"2026-09-09\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"RI\",\"total\":417,\"retained\":416,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"TN\",\"total\":40,\"retained\":40,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-09\",\"state\":\"TX\",\"total\":3111,\"retained\":3103,\"new\":4,\"winback\":4,\"churned\":41,\"retRate\":98.7},{\"snap\":\"2026-09-09\",\"state\":\"VA\",\"total\":481,\"retained\":480,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-09-09\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"AL\",\"total\":127,\"retained\":127,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.22},{\"snap\":\"2026-09-15\",\"state\":\"AZ\",\"total\":132,\"retained\":132,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"CA\",\"total\":50,\"retained\":50,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"CO\",\"total\":409,\"retained\":408,\"new\":0,\"winback\":1,\"churned\":5,\"retRate\":98.79},{\"snap\":\"2026-09-15\",\"state\":\"CT\",\"total\":477,\"retained\":474,\"new\":2,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"DE\",\"total\":266,\"retained\":266,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"FL\",\"total\":3946,\"retained\":3941,\"new\":3,\"winback\":2,\"churned\":12,\"retRate\":99.7},{\"snap\":\"2026-09-15\",\"state\":\"GA\",\"total\":57,\"retained\":57,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":96.61},{\"snap\":\"2026-09-15\",\"state\":\"LA\",\"total\":94,\"retained\":92,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":98.92},{\"snap\":\"2026-09-15\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"MI\",\"total\":102,\"retained\":99,\"new\":0,\"winback\":3,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"NC\",\"total\":1254,\"retained\":1242,\"new\":2,\"winback\":10,\"churned\":4,\"retRate\":99.68},{\"snap\":\"2026-09-15\",\"state\":\"NE\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-09-15\",\"state\":\"NJ\",\"total\":6704,\"retained\":6663,\"new\":24,\"winback\":17,\"churned\":31,\"retRate\":99.54},{\"snap\":\"2026-09-15\",\"state\":\"NV\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":50.0},{\"snap\":\"2026-09-15\",\"state\":\"NY\",\"total\":398,\"retained\":394,\"new\":2,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"OH\",\"total\":352,\"retained\":351,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.43},{\"snap\":\"2026-09-15\",\"state\":\"PA\",\"total\":2681,\"retained\":2673,\"new\":3,\"winback\":5,\"churned\":5,\"retRate\":99.81},{\"snap\":\"2026-09-15\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"RI\",\"total\":417,\"retained\":417,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"SC\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"TN\",\"total\":40,\"retained\":40,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-15\",\"state\":\"TX\",\"total\":3132,\"retained\":3100,\"new\":4,\"winback\":28,\"churned\":11,\"retRate\":99.65},{\"snap\":\"2026-09-15\",\"state\":\"VA\",\"total\":479,\"retained\":479,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-09-15\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"AL\",\"total\":127,\"retained\":127,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"AZ\",\"total\":133,\"retained\":132,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"CA\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.0},{\"snap\":\"2026-09-22\",\"state\":\"CO\",\"total\":410,\"retained\":409,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"CT\",\"total\":478,\"retained\":476,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-09-22\",\"state\":\"DE\",\"total\":266,\"retained\":266,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"FL\",\"total\":3943,\"retained\":3935,\"new\":1,\"winback\":7,\"churned\":11,\"retRate\":99.72},{\"snap\":\"2026-09-22\",\"state\":\"GA\",\"total\":59,\"retained\":56,\"new\":1,\"winback\":2,\"churned\":1,\"retRate\":98.25},{\"snap\":\"2026-09-22\",\"state\":\"LA\",\"total\":95,\"retained\":93,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":98.94},{\"snap\":\"2026-09-22\",\"state\":\"MI\",\"total\":100,\"retained\":100,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.04},{\"snap\":\"2026-09-22\",\"state\":\"NC\",\"total\":1258,\"retained\":1252,\"new\":3,\"winback\":3,\"churned\":2,\"retRate\":99.84},{\"snap\":\"2026-09-22\",\"state\":\"NE\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"NJ\",\"total\":6688,\"retained\":6652,\"new\":17,\"winback\":19,\"churned\":52,\"retRate\":99.22},{\"snap\":\"2026-09-22\",\"state\":\"NV\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":0.0},{\"snap\":\"2026-09-22\",\"state\":\"NY\",\"total\":396,\"retained\":395,\"new\":1,\"winback\":0,\"churned\":3,\"retRate\":99.25},{\"snap\":\"2026-09-22\",\"state\":\"OH\",\"total\":350,\"retained\":348,\"new\":0,\"winback\":2,\"churned\":4,\"retRate\":98.86},{\"snap\":\"2026-09-22\",\"state\":\"PA\",\"total\":2681,\"retained\":2676,\"new\":5,\"winback\":0,\"churned\":5,\"retRate\":99.81},{\"snap\":\"2026-09-22\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"RI\",\"total\":416,\"retained\":416,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-09-22\",\"state\":\"SC\",\"total\":46,\"retained\":46,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":95.83},{\"snap\":\"2026-09-22\",\"state\":\"TN\",\"total\":40,\"retained\":40,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-22\",\"state\":\"TX\",\"total\":3125,\"retained\":3119,\"new\":2,\"winback\":4,\"churned\":13,\"retRate\":99.58},{\"snap\":\"2026-09-22\",\"state\":\"VA\",\"total\":477,\"retained\":477,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-09-22\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"AL\",\"total\":128,\"retained\":127,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"AZ\",\"total\":134,\"retained\":133,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"CA\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"CO\",\"total\":410,\"retained\":410,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"CT\",\"total\":479,\"retained\":476,\"new\":3,\"winback\":0,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-09-29\",\"state\":\"DE\",\"total\":266,\"retained\":266,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"FL\",\"total\":3939,\"retained\":3928,\"new\":2,\"winback\":9,\"churned\":15,\"retRate\":99.62},{\"snap\":\"2026-09-29\",\"state\":\"GA\",\"total\":57,\"retained\":57,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":96.61},{\"snap\":\"2026-09-29\",\"state\":\"LA\",\"total\":94,\"retained\":93,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":97.89},{\"snap\":\"2026-09-29\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"NC\",\"total\":1257,\"retained\":1253,\"new\":1,\"winback\":3,\"churned\":5,\"retRate\":99.6},{\"snap\":\"2026-09-29\",\"state\":\"NE\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"NJ\",\"total\":6702,\"retained\":6665,\"new\":24,\"winback\":13,\"churned\":23,\"retRate\":99.66},{\"snap\":\"2026-09-29\",\"state\":\"NY\",\"total\":399,\"retained\":396,\"new\":1,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"OH\",\"total\":349,\"retained\":349,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.71},{\"snap\":\"2026-09-29\",\"state\":\"PA\",\"total\":2679,\"retained\":2676,\"new\":3,\"winback\":0,\"churned\":5,\"retRate\":99.81},{\"snap\":\"2026-09-29\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"RI\",\"total\":415,\"retained\":415,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-09-29\",\"state\":\"SC\",\"total\":47,\"retained\":46,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-09-29\",\"state\":\"TN\",\"total\":39,\"retained\":39,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.5},{\"snap\":\"2026-09-29\",\"state\":\"TX\",\"total\":3126,\"retained\":3119,\"new\":2,\"winback\":5,\"churned\":6,\"retRate\":99.81},{\"snap\":\"2026-09-29\",\"state\":\"VA\",\"total\":476,\"retained\":475,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":99.58},{\"snap\":\"2026-09-29\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"state\":\"AL\",\"total\":126,\"retained\":126,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.44},{\"snap\":\"2026-10-06\",\"state\":\"AZ\",\"total\":131,\"retained\":131,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":97.76},{\"snap\":\"2026-10-06\",\"state\":\"CA\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"state\":\"CO\",\"total\":406,\"retained\":406,\"new\":0,\"winback\":0,\"churned\":4,\"retRate\":99.02},{\"snap\":\"2026-10-06\",\"state\":\"CT\",\"total\":473,\"retained\":471,\"new\":0,\"winback\":2,\"churned\":8,\"retRate\":98.33},{\"snap\":\"2026-10-06\",\"state\":\"DE\",\"total\":267,\"retained\":265,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.62},{\"snap\":\"2026-10-06\",\"state\":\"FL\",\"total\":3886,\"retained\":3875,\"new\":3,\"winback\":8,\"churned\":64,\"retRate\":98.38},{\"snap\":\"2026-10-06\",\"state\":\"GA\",\"total\":58,\"retained\":57,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"state\":\"LA\",\"total\":93,\"retained\":93,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":98.94},{\"snap\":\"2026-10-06\",\"state\":\"MI\",\"total\":100,\"retained\":100,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.01},{\"snap\":\"2026-10-06\",\"state\":\"NC\",\"total\":1245,\"retained\":1242,\"new\":0,\"winback\":3,\"churned\":15,\"retRate\":98.81},{\"snap\":\"2026-10-06\",\"state\":\"NJ\",\"total\":6648,\"retained\":6632,\"new\":6,\"winback\":10,\"churned\":70,\"retRate\":98.96},{\"snap\":\"2026-10-06\",\"state\":\"NV\",\"total\":2,\"retained\":0,\"new\":0,\"winback\":2,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-10-06\",\"state\":\"NY\",\"total\":390,\"retained\":390,\"new\":0,\"winback\":0,\"churned\":9,\"retRate\":97.74},{\"snap\":\"2026-10-06\",\"state\":\"OH\",\"total\":339,\"retained\":338,\"new\":0,\"winback\":1,\"churned\":11,\"retRate\":96.85},{\"snap\":\"2026-10-06\",\"state\":\"PA\",\"total\":2665,\"retained\":2663,\"new\":1,\"winback\":1,\"churned\":16,\"retRate\":99.4},{\"snap\":\"2026-10-06\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-06\",\"state\":\"RI\",\"total\":413,\"retained\":413,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.52},{\"snap\":\"2026-10-06\",\"state\":\"SC\",\"total\":44,\"retained\":44,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":93.62},{\"snap\":\"2026-10-06\",\"state\":\"TN\",\"total\":37,\"retained\":37,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":94.87},{\"snap\":\"2026-10-06\",\"state\":\"TX\",\"total\":3100,\"retained\":3099,\"new\":0,\"winback\":1,\"churned\":27,\"retRate\":99.14},{\"snap\":\"2026-10-06\",\"state\":\"VA\",\"total\":473,\"retained\":470,\"new\":2,\"winback\":1,\"churned\":6,\"retRate\":98.74},{\"snap\":\"2026-10-06\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"AL\",\"total\":126,\"retained\":126,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"AZ\",\"total\":132,\"retained\":131,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"CA\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"CO\",\"total\":405,\"retained\":405,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-10-13\",\"state\":\"CT\",\"total\":478,\"retained\":472,\"new\":6,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-10-13\",\"state\":\"DE\",\"total\":267,\"retained\":266,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.63},{\"snap\":\"2026-10-13\",\"state\":\"FL\",\"total\":3883,\"retained\":3872,\"new\":2,\"winback\":9,\"churned\":14,\"retRate\":99.64},{\"snap\":\"2026-10-13\",\"state\":\"GA\",\"total\":59,\"retained\":58,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"LA\",\"total\":94,\"retained\":92,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":98.92},{\"snap\":\"2026-10-13\",\"state\":\"ME\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-10-13\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"NC\",\"total\":1251,\"retained\":1243,\"new\":4,\"winback\":4,\"churned\":2,\"retRate\":99.84},{\"snap\":\"2026-10-13\",\"state\":\"NJ\",\"total\":6663,\"retained\":6625,\"new\":18,\"winback\":20,\"churned\":23,\"retRate\":99.65},{\"snap\":\"2026-10-13\",\"state\":\"NV\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"NY\",\"total\":389,\"retained\":389,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-10-13\",\"state\":\"OH\",\"total\":341,\"retained\":337,\"new\":0,\"winback\":4,\"churned\":2,\"retRate\":99.41},{\"snap\":\"2026-10-13\",\"state\":\"OK\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-10-13\",\"state\":\"PA\",\"total\":2673,\"retained\":2662,\"new\":8,\"winback\":3,\"churned\":3,\"retRate\":99.89},{\"snap\":\"2026-10-13\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"RI\",\"total\":413,\"retained\":413,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"SC\",\"total\":45,\"retained\":44,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-13\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.3},{\"snap\":\"2026-10-13\",\"state\":\"TX\",\"total\":3107,\"retained\":3092,\"new\":8,\"winback\":7,\"churned\":8,\"retRate\":99.74},{\"snap\":\"2026-10-13\",\"state\":\"VA\",\"total\":472,\"retained\":472,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-10-13\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"AL\",\"total\":126,\"retained\":126,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"AZ\",\"total\":131,\"retained\":131,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.24},{\"snap\":\"2026-10-20\",\"state\":\"CA\",\"total\":49,\"retained\":49,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"CO\",\"total\":404,\"retained\":403,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.51},{\"snap\":\"2026-10-20\",\"state\":\"CT\",\"total\":482,\"retained\":475,\"new\":5,\"winback\":2,\"churned\":3,\"retRate\":99.37},{\"snap\":\"2026-10-20\",\"state\":\"DE\",\"total\":268,\"retained\":267,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"FL\",\"total\":3880,\"retained\":3865,\"new\":4,\"winback\":11,\"churned\":18,\"retRate\":99.54},{\"snap\":\"2026-10-20\",\"state\":\"GA\",\"total\":54,\"retained\":53,\"new\":1,\"winback\":0,\"churned\":6,\"retRate\":89.83},{\"snap\":\"2026-10-20\",\"state\":\"LA\",\"total\":93,\"retained\":92,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":97.87},{\"snap\":\"2026-10-20\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.01},{\"snap\":\"2026-10-20\",\"state\":\"NC\",\"total\":1244,\"retained\":1241,\"new\":1,\"winback\":2,\"churned\":10,\"retRate\":99.2},{\"snap\":\"2026-10-20\",\"state\":\"NJ\",\"total\":6647,\"retained\":6623,\"new\":13,\"winback\":11,\"churned\":40,\"retRate\":99.4},{\"snap\":\"2026-10-20\",\"state\":\"NV\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":50.0},{\"snap\":\"2026-10-20\",\"state\":\"NY\",\"total\":390,\"retained\":388,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-10-20\",\"state\":\"OH\",\"total\":283,\"retained\":280,\"new\":2,\"winback\":1,\"churned\":61,\"retRate\":82.11},{\"snap\":\"2026-10-20\",\"state\":\"OK\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"PA\",\"total\":2676,\"retained\":2669,\"new\":5,\"winback\":2,\"churned\":4,\"retRate\":99.85},{\"snap\":\"2026-10-20\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"RI\",\"total\":413,\"retained\":413,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"SC\",\"total\":44,\"retained\":44,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.78},{\"snap\":\"2026-10-20\",\"state\":\"TN\",\"total\":37,\"retained\":36,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-20\",\"state\":\"TX\",\"total\":3101,\"retained\":3096,\"new\":1,\"winback\":4,\"churned\":11,\"retRate\":99.65},{\"snap\":\"2026-10-20\",\"state\":\"VA\",\"total\":473,\"retained\":471,\"new\":2,\"winback\":0,\"churned\":1,\"retRate\":99.79},{\"snap\":\"2026-10-20\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"state\":\"AL\",\"total\":125,\"retained\":125,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.21},{\"snap\":\"2026-10-27\",\"state\":\"AZ\",\"total\":131,\"retained\":130,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.24},{\"snap\":\"2026-10-27\",\"state\":\"CA\",\"total\":48,\"retained\":48,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.96},{\"snap\":\"2026-10-27\",\"state\":\"CO\",\"total\":401,\"retained\":401,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":99.26},{\"snap\":\"2026-10-27\",\"state\":\"CT\",\"total\":503,\"retained\":479,\"new\":21,\"winback\":3,\"churned\":3,\"retRate\":99.38},{\"snap\":\"2026-10-27\",\"state\":\"DE\",\"total\":265,\"retained\":265,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":98.88},{\"snap\":\"2026-10-27\",\"state\":\"FL\",\"total\":3881,\"retained\":3860,\"new\":9,\"winback\":12,\"churned\":20,\"retRate\":99.48},{\"snap\":\"2026-10-27\",\"state\":\"GA\",\"total\":51,\"retained\":51,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":94.44},{\"snap\":\"2026-10-27\",\"state\":\"LA\",\"total\":92,\"retained\":91,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":97.85},{\"snap\":\"2026-10-27\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.01},{\"snap\":\"2026-10-27\",\"state\":\"NC\",\"total\":1245,\"retained\":1237,\"new\":3,\"winback\":5,\"churned\":7,\"retRate\":99.44},{\"snap\":\"2026-10-27\",\"state\":\"NJ\",\"total\":6663,\"retained\":6602,\"new\":36,\"winback\":25,\"churned\":45,\"retRate\":99.32},{\"snap\":\"2026-10-27\",\"state\":\"NY\",\"total\":390,\"retained\":388,\"new\":2,\"winback\":0,\"churned\":2,\"retRate\":99.49},{\"snap\":\"2026-10-27\",\"state\":\"OH\",\"total\":262,\"retained\":242,\"new\":3,\"winback\":17,\"churned\":41,\"retRate\":85.51},{\"snap\":\"2026-10-27\",\"state\":\"OK\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"state\":\"PA\",\"total\":2674,\"retained\":2668,\"new\":2,\"winback\":4,\"churned\":8,\"retRate\":99.7},{\"snap\":\"2026-10-27\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"state\":\"RI\",\"total\":412,\"retained\":412,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.76},{\"snap\":\"2026-10-27\",\"state\":\"SC\",\"total\":43,\"retained\":43,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.73},{\"snap\":\"2026-10-27\",\"state\":\"TN\",\"total\":37,\"retained\":37,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-10-27\",\"state\":\"TX\",\"total\":3097,\"retained\":3087,\"new\":4,\"winback\":6,\"churned\":14,\"retRate\":99.55},{\"snap\":\"2026-10-27\",\"state\":\"VA\",\"total\":471,\"retained\":469,\"new\":0,\"winback\":2,\"churned\":4,\"retRate\":99.15},{\"snap\":\"2026-10-27\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"AL\",\"total\":125,\"retained\":125,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"AZ\",\"total\":127,\"retained\":127,\"new\":0,\"winback\":0,\"churned\":4,\"retRate\":96.95},{\"snap\":\"2026-11-03\",\"state\":\"CA\",\"total\":48,\"retained\":47,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":97.92},{\"snap\":\"2026-11-03\",\"state\":\"CO\",\"total\":400,\"retained\":399,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.5},{\"snap\":\"2026-11-03\",\"state\":\"CT\",\"total\":512,\"retained\":500,\"new\":9,\"winback\":3,\"churned\":3,\"retRate\":99.4},{\"snap\":\"2026-11-03\",\"state\":\"DE\",\"total\":263,\"retained\":263,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.25},{\"snap\":\"2026-11-03\",\"state\":\"FL\",\"total\":3815,\"retained\":3800,\"new\":3,\"winback\":12,\"churned\":81,\"retRate\":97.91},{\"snap\":\"2026-11-03\",\"state\":\"GA\",\"total\":53,\"retained\":51,\"new\":0,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"LA\",\"total\":92,\"retained\":90,\"new\":0,\"winback\":2,\"churned\":2,\"retRate\":97.83},{\"snap\":\"2026-11-03\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"MI\",\"total\":101,\"retained\":101,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"NC\",\"total\":1238,\"retained\":1229,\"new\":4,\"winback\":5,\"churned\":16,\"retRate\":98.71},{\"snap\":\"2026-11-03\",\"state\":\"NJ\",\"total\":6644,\"retained\":6551,\"new\":35,\"winback\":58,\"churned\":112,\"retRate\":98.32},{\"snap\":\"2026-11-03\",\"state\":\"NV\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-11-03\",\"state\":\"NY\",\"total\":389,\"retained\":384,\"new\":1,\"winback\":4,\"churned\":6,\"retRate\":98.46},{\"snap\":\"2026-11-03\",\"state\":\"OH\",\"total\":234,\"retained\":226,\"new\":4,\"winback\":4,\"churned\":36,\"retRate\":86.26},{\"snap\":\"2026-11-03\",\"state\":\"PA\",\"total\":2666,\"retained\":2655,\"new\":4,\"winback\":7,\"churned\":19,\"retRate\":99.29},{\"snap\":\"2026-11-03\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-03\",\"state\":\"RI\",\"total\":409,\"retained\":409,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":99.27},{\"snap\":\"2026-11-03\",\"state\":\"SC\",\"total\":43,\"retained\":42,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":97.67},{\"snap\":\"2026-11-03\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.3},{\"snap\":\"2026-11-03\",\"state\":\"TX\",\"total\":3065,\"retained\":3055,\"new\":2,\"winback\":8,\"churned\":42,\"retRate\":98.64},{\"snap\":\"2026-11-03\",\"state\":\"VA\",\"total\":443,\"retained\":441,\"new\":0,\"winback\":2,\"churned\":30,\"retRate\":93.63},{\"snap\":\"2026-11-03\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"state\":\"AL\",\"total\":124,\"retained\":124,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.2},{\"snap\":\"2026-11-10\",\"state\":\"AZ\",\"total\":129,\"retained\":126,\"new\":1,\"winback\":2,\"churned\":1,\"retRate\":99.21},{\"snap\":\"2026-11-10\",\"state\":\"CA\",\"total\":45,\"retained\":45,\"new\":0,\"winback\":0,\"churned\":3,\"retRate\":93.75},{\"snap\":\"2026-11-10\",\"state\":\"CO\",\"total\":402,\"retained\":399,\"new\":0,\"winback\":3,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-11-10\",\"state\":\"CT\",\"total\":526,\"retained\":506,\"new\":18,\"winback\":2,\"churned\":6,\"retRate\":98.83},{\"snap\":\"2026-11-10\",\"state\":\"DE\",\"total\":261,\"retained\":260,\"new\":0,\"winback\":1,\"churned\":3,\"retRate\":98.86},{\"snap\":\"2026-11-10\",\"state\":\"FL\",\"total\":3800,\"retained\":3780,\"new\":0,\"winback\":20,\"churned\":35,\"retRate\":99.08},{\"snap\":\"2026-11-10\",\"state\":\"GA\",\"total\":54,\"retained\":52,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":98.11},{\"snap\":\"2026-11-10\",\"state\":\"LA\",\"total\":90,\"retained\":90,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":97.83},{\"snap\":\"2026-11-10\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"state\":\"MI\",\"total\":101,\"retained\":101,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"state\":\"NC\",\"total\":1230,\"retained\":1223,\"new\":2,\"winback\":5,\"churned\":15,\"retRate\":98.79},{\"snap\":\"2026-11-10\",\"state\":\"NJ\",\"total\":6634,\"retained\":6571,\"new\":26,\"winback\":37,\"churned\":73,\"retRate\":98.9},{\"snap\":\"2026-11-10\",\"state\":\"NY\",\"total\":387,\"retained\":384,\"new\":1,\"winback\":2,\"churned\":5,\"retRate\":98.71},{\"snap\":\"2026-11-10\",\"state\":\"OH\",\"total\":256,\"retained\":224,\"new\":10,\"winback\":22,\"churned\":10,\"retRate\":95.73},{\"snap\":\"2026-11-10\",\"state\":\"PA\",\"total\":2663,\"retained\":2659,\"new\":1,\"winback\":3,\"churned\":7,\"retRate\":99.74},{\"snap\":\"2026-11-10\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"state\":\"RI\",\"total\":407,\"retained\":407,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.51},{\"snap\":\"2026-11-10\",\"state\":\"SC\",\"total\":44,\"retained\":42,\"new\":1,\"winback\":1,\"churned\":1,\"retRate\":97.67},{\"snap\":\"2026-11-10\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-10\",\"state\":\"TX\",\"total\":3068,\"retained\":3046,\"new\":6,\"winback\":16,\"churned\":19,\"retRate\":99.38},{\"snap\":\"2026-11-10\",\"state\":\"VA\",\"total\":438,\"retained\":437,\"new\":0,\"winback\":1,\"churned\":6,\"retRate\":98.65},{\"snap\":\"2026-11-10\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"AL\",\"total\":123,\"retained\":123,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.19},{\"snap\":\"2026-11-17\",\"state\":\"AZ\",\"total\":131,\"retained\":128,\"new\":2,\"winback\":1,\"churned\":1,\"retRate\":99.22},{\"snap\":\"2026-11-17\",\"state\":\"CA\",\"total\":45,\"retained\":45,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"CO\",\"total\":401,\"retained\":400,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":99.5},{\"snap\":\"2026-11-17\",\"state\":\"CT\",\"total\":564,\"retained\":523,\"new\":40,\"winback\":1,\"churned\":3,\"retRate\":99.43},{\"snap\":\"2026-11-17\",\"state\":\"DE\",\"total\":261,\"retained\":261,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"FL\",\"total\":3791,\"retained\":3769,\"new\":4,\"winback\":18,\"churned\":31,\"retRate\":99.18},{\"snap\":\"2026-11-17\",\"state\":\"GA\",\"total\":52,\"retained\":52,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":96.3},{\"snap\":\"2026-11-17\",\"state\":\"LA\",\"total\":92,\"retained\":89,\"new\":0,\"winback\":3,\"churned\":1,\"retRate\":98.89},{\"snap\":\"2026-11-17\",\"state\":\"MI\",\"total\":100,\"retained\":99,\"new\":1,\"winback\":0,\"churned\":2,\"retRate\":98.02},{\"snap\":\"2026-11-17\",\"state\":\"NC\",\"total\":1234,\"retained\":1222,\"new\":4,\"winback\":8,\"churned\":8,\"retRate\":99.35},{\"snap\":\"2026-11-17\",\"state\":\"NJ\",\"total\":6673,\"retained\":6580,\"new\":45,\"winback\":48,\"churned\":54,\"retRate\":99.19},{\"snap\":\"2026-11-17\",\"state\":\"NV\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-11-17\",\"state\":\"NY\",\"total\":393,\"retained\":386,\"new\":4,\"winback\":3,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-11-17\",\"state\":\"OH\",\"total\":264,\"retained\":241,\"new\":13,\"winback\":10,\"churned\":15,\"retRate\":94.14},{\"snap\":\"2026-11-17\",\"state\":\"PA\",\"total\":2670,\"retained\":2656,\"new\":7,\"winback\":7,\"churned\":7,\"retRate\":99.74},{\"snap\":\"2026-11-17\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"RI\",\"total\":407,\"retained\":407,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"SC\",\"total\":44,\"retained\":44,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-11-17\",\"state\":\"TX\",\"total\":3057,\"retained\":3044,\"new\":6,\"winback\":7,\"churned\":24,\"retRate\":99.22},{\"snap\":\"2026-11-17\",\"state\":\"VA\",\"total\":436,\"retained\":434,\"new\":0,\"winback\":2,\"churned\":4,\"retRate\":99.09},{\"snap\":\"2026-11-17\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"AL\",\"total\":121,\"retained\":121,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":98.37},{\"snap\":\"2026-12-01\",\"state\":\"AZ\",\"total\":129,\"retained\":127,\"new\":2,\"winback\":0,\"churned\":4,\"retRate\":96.95},{\"snap\":\"2026-12-01\",\"state\":\"CA\",\"total\":45,\"retained\":45,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"CO\",\"total\":403,\"retained\":401,\"new\":1,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"CT\",\"total\":581,\"retained\":554,\"new\":26,\"winback\":1,\"churned\":10,\"retRate\":98.23},{\"snap\":\"2026-12-01\",\"state\":\"DE\",\"total\":265,\"retained\":261,\"new\":4,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"FL\",\"total\":3767,\"retained\":3740,\"new\":6,\"winback\":21,\"churned\":51,\"retRate\":98.65},{\"snap\":\"2026-12-01\",\"state\":\"GA\",\"total\":54,\"retained\":52,\"new\":0,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"LA\",\"total\":93,\"retained\":91,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":98.91},{\"snap\":\"2026-12-01\",\"state\":\"ME\",\"total\":1,\"retained\":0,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-12-01\",\"state\":\"MI\",\"total\":101,\"retained\":100,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"NC\",\"total\":1230,\"retained\":1220,\"new\":4,\"winback\":6,\"churned\":14,\"retRate\":98.87},{\"snap\":\"2026-12-01\",\"state\":\"NJ\",\"total\":6675,\"retained\":6590,\"new\":60,\"winback\":25,\"churned\":83,\"retRate\":98.76},{\"snap\":\"2026-12-01\",\"state\":\"NV\",\"total\":2,\"retained\":1,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"NY\",\"total\":393,\"retained\":389,\"new\":2,\"winback\":2,\"churned\":4,\"retRate\":98.98},{\"snap\":\"2026-12-01\",\"state\":\"OH\",\"total\":269,\"retained\":253,\"new\":7,\"winback\":9,\"churned\":11,\"retRate\":95.83},{\"snap\":\"2026-12-01\",\"state\":\"PA\",\"total\":2677,\"retained\":2661,\"new\":9,\"winback\":7,\"churned\":9,\"retRate\":99.66},{\"snap\":\"2026-12-01\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"RI\",\"total\":405,\"retained\":405,\"new\":0,\"winback\":0,\"churned\":2,\"retRate\":99.51},{\"snap\":\"2026-12-01\",\"state\":\"SC\",\"total\":45,\"retained\":44,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-01\",\"state\":\"TX\",\"total\":3042,\"retained\":3022,\"new\":6,\"winback\":14,\"churned\":35,\"retRate\":98.86},{\"snap\":\"2026-12-01\",\"state\":\"VA\",\"total\":427,\"retained\":426,\"new\":1,\"winback\":0,\"churned\":10,\"retRate\":97.71},{\"snap\":\"2026-12-01\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"AL\",\"total\":120,\"retained\":120,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.17},{\"snap\":\"2026-12-08\",\"state\":\"AZ\",\"total\":130,\"retained\":129,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"CA\",\"total\":44,\"retained\":44,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.78},{\"snap\":\"2026-12-08\",\"state\":\"CO\",\"total\":397,\"retained\":396,\"new\":0,\"winback\":1,\"churned\":7,\"retRate\":98.26},{\"snap\":\"2026-12-08\",\"state\":\"CT\",\"total\":576,\"retained\":574,\"new\":2,\"winback\":0,\"churned\":7,\"retRate\":98.8},{\"snap\":\"2026-12-08\",\"state\":\"DE\",\"total\":264,\"retained\":264,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.62},{\"snap\":\"2026-12-08\",\"state\":\"FL\",\"total\":3748,\"retained\":3728,\"new\":4,\"winback\":16,\"churned\":39,\"retRate\":98.96},{\"snap\":\"2026-12-08\",\"state\":\"GA\",\"total\":51,\"retained\":50,\"new\":0,\"winback\":1,\"churned\":4,\"retRate\":92.59},{\"snap\":\"2026-12-08\",\"state\":\"LA\",\"total\":93,\"retained\":92,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":98.92},{\"snap\":\"2026-12-08\",\"state\":\"ME\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"MI\",\"total\":102,\"retained\":100,\"new\":0,\"winback\":2,\"churned\":1,\"retRate\":99.01},{\"snap\":\"2026-12-08\",\"state\":\"NC\",\"total\":1225,\"retained\":1220,\"new\":2,\"winback\":3,\"churned\":10,\"retRate\":99.19},{\"snap\":\"2026-12-08\",\"state\":\"NJ\",\"total\":6632,\"retained\":6605,\"new\":11,\"winback\":16,\"churned\":70,\"retRate\":98.95},{\"snap\":\"2026-12-08\",\"state\":\"NY\",\"total\":389,\"retained\":387,\"new\":1,\"winback\":1,\"churned\":6,\"retRate\":98.47},{\"snap\":\"2026-12-08\",\"state\":\"OH\",\"total\":260,\"retained\":257,\"new\":2,\"winback\":1,\"churned\":12,\"retRate\":95.54},{\"snap\":\"2026-12-08\",\"state\":\"PA\",\"total\":2665,\"retained\":2661,\"new\":4,\"winback\":0,\"churned\":16,\"retRate\":99.4},{\"snap\":\"2026-12-08\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"RI\",\"total\":400,\"retained\":400,\"new\":0,\"winback\":0,\"churned\":5,\"retRate\":98.77},{\"snap\":\"2026-12-08\",\"state\":\"SC\",\"total\":45,\"retained\":45,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"TN\",\"total\":36,\"retained\":36,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-08\",\"state\":\"TX\",\"total\":3022,\"retained\":3016,\"new\":0,\"winback\":6,\"churned\":26,\"retRate\":99.15},{\"snap\":\"2026-12-08\",\"state\":\"VA\",\"total\":434,\"retained\":423,\"new\":0,\"winback\":11,\"churned\":4,\"retRate\":99.06},{\"snap\":\"2026-12-08\",\"state\":\"WA\",\"total\":1,\"retained\":0,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":null},{\"snap\":\"2026-12-08\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"AL\",\"total\":120,\"retained\":120,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"AZ\",\"total\":129,\"retained\":129,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.23},{\"snap\":\"2026-12-15\",\"state\":\"CA\",\"total\":45,\"retained\":44,\"new\":0,\"winback\":1,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"CO\",\"total\":397,\"retained\":396,\"new\":0,\"winback\":1,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-12-15\",\"state\":\"CT\",\"total\":588,\"retained\":568,\"new\":19,\"winback\":1,\"churned\":8,\"retRate\":98.61},{\"snap\":\"2026-12-15\",\"state\":\"DE\",\"total\":265,\"retained\":264,\"new\":1,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"FL\",\"total\":3745,\"retained\":3723,\"new\":11,\"winback\":11,\"churned\":25,\"retRate\":99.33},{\"snap\":\"2026-12-15\",\"state\":\"GA\",\"total\":53,\"retained\":51,\"new\":0,\"winback\":2,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"LA\",\"total\":92,\"retained\":91,\"new\":0,\"winback\":1,\"churned\":2,\"retRate\":97.85},{\"snap\":\"2026-12-15\",\"state\":\"MI\",\"total\":102,\"retained\":101,\"new\":1,\"winback\":0,\"churned\":1,\"retRate\":99.02},{\"snap\":\"2026-12-15\",\"state\":\"NC\",\"total\":1232,\"retained\":1220,\"new\":8,\"winback\":4,\"churned\":5,\"retRate\":99.59},{\"snap\":\"2026-12-15\",\"state\":\"NJ\",\"total\":6710,\"retained\":6595,\"new\":67,\"winback\":48,\"churned\":37,\"retRate\":99.44},{\"snap\":\"2026-12-15\",\"state\":\"NY\",\"total\":393,\"retained\":388,\"new\":2,\"winback\":3,\"churned\":1,\"retRate\":99.74},{\"snap\":\"2026-12-15\",\"state\":\"OH\",\"total\":268,\"retained\":256,\"new\":5,\"winback\":7,\"churned\":4,\"retRate\":98.46},{\"snap\":\"2026-12-15\",\"state\":\"PA\",\"total\":2665,\"retained\":2657,\"new\":6,\"winback\":2,\"churned\":8,\"retRate\":99.7},{\"snap\":\"2026-12-15\",\"state\":\"PR\",\"total\":2,\"retained\":2,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"RI\",\"total\":399,\"retained\":399,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":99.75},{\"snap\":\"2026-12-15\",\"state\":\"SC\",\"total\":44,\"retained\":44,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.78},{\"snap\":\"2026-12-15\",\"state\":\"TN\",\"total\":35,\"retained\":35,\"new\":0,\"winback\":0,\"churned\":1,\"retRate\":97.22},{\"snap\":\"2026-12-15\",\"state\":\"TX\",\"total\":3035,\"retained\":3012,\"new\":9,\"winback\":14,\"churned\":10,\"retRate\":99.67},{\"snap\":\"2026-12-15\",\"state\":\"VA\",\"total\":428,\"retained\":428,\"new\":0,\"winback\":0,\"churned\":6,\"retRate\":98.62},{\"snap\":\"2026-12-15\",\"state\":\"WA\",\"total\":1,\"retained\":1,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0},{\"snap\":\"2026-12-15\",\"state\":\"WI\",\"total\":6,\"retained\":6,\"new\":0,\"winback\":0,\"churned\":0,\"retRate\":100.0}],\"tenureGlobal\":{\"1-2 yr\":12243,\"6-12 mo\":7126,\"3-6 mo\":507,\"Unknown\":488,\"0-3 mo\":313,\"2-3 yr\":91,\"3+ yr\":20},\"tenureByAgency\":[{\"agency\":\"ALFARY GROUP\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"1-2 yr\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"6-12 mo\",\"count\":0},{\"agency\":\"ALFARY GROUP\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"1-2 yr\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"6-12 mo\",\"count\":0},{\"agency\":\"AMC CARE GROUP LLC\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"AMC Care Group\",\"bucket\":\"0-3 mo\",\"count\":27},{\"agency\":\"AMC Care Group\",\"bucket\":\"1-2 yr\",\"count\":359},{\"agency\":\"AMC Care Group\",\"bucket\":\"2-3 yr\",\"count\":6},{\"agency\":\"AMC Care Group\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"AMC Care Group\",\"bucket\":\"3-6 mo\",\"count\":34},{\"agency\":\"AMC Care Group\",\"bucket\":\"6-12 mo\",\"count\":278},{\"agency\":\"AMC Care Group\",\"bucket\":\"Unknown\",\"count\":18},{\"agency\":\"AllCare Mar\",\"bucket\":\"0-3 mo\",\"count\":127},{\"agency\":\"AllCare Mar\",\"bucket\":\"1-2 yr\",\"count\":5282},{\"agency\":\"AllCare Mar\",\"bucket\":\"2-3 yr\",\"count\":41},{\"agency\":\"AllCare Mar\",\"bucket\":\"3+ yr\",\"count\":16},{\"agency\":\"AllCare Mar\",\"bucket\":\"3-6 mo\",\"count\":204},{\"agency\":\"AllCare Mar\",\"bucket\":\"6-12 mo\",\"count\":2329},{\"agency\":\"AllCare Mar\",\"bucket\":\"Unknown\",\"count\":254},{\"agency\":\"Concep Care\",\"bucket\":\"0-3 mo\",\"count\":2},{\"agency\":\"Concep Care\",\"bucket\":\"1-2 yr\",\"count\":3134},{\"agency\":\"Concep Care\",\"bucket\":\"2-3 yr\",\"count\":22},{\"agency\":\"Concep Care\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"Concep Care\",\"bucket\":\"3-6 mo\",\"count\":26},{\"agency\":\"Concep Care\",\"bucket\":\"6-12 mo\",\"count\":1572},{\"agency\":\"Concep Care\",\"bucket\":\"Unknown\",\"count\":2},{\"agency\":\"GW Ins Group\",\"bucket\":\"0-3 mo\",\"count\":76},{\"agency\":\"GW Ins Group\",\"bucket\":\"1-2 yr\",\"count\":905},{\"agency\":\"GW Ins Group\",\"bucket\":\"2-3 yr\",\"count\":11},{\"agency\":\"GW Ins Group\",\"bucket\":\"3+ yr\",\"count\":1},{\"agency\":\"GW Ins Group\",\"bucket\":\"3-6 mo\",\"count\":102},{\"agency\":\"GW Ins Group\",\"bucket\":\"6-12 mo\",\"count\":637},{\"agency\":\"GW Ins Group\",\"bucket\":\"Unknown\",\"count\":129},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"1-2 yr\",\"count\":2},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"3+ yr\",\"count\":1},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"6-12 mo\",\"count\":2},{\"agency\":\"Gandhi, Manish\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"JPM Solutions\",\"bucket\":\"0-3 mo\",\"count\":13},{\"agency\":\"JPM Solutions\",\"bucket\":\"1-2 yr\",\"count\":62},{\"agency\":\"JPM Solutions\",\"bucket\":\"2-3 yr\",\"count\":1},{\"agency\":\"JPM Solutions\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"JPM Solutions\",\"bucket\":\"3-6 mo\",\"count\":26},{\"agency\":\"JPM Solutions\",\"bucket\":\"6-12 mo\",\"count\":158},{\"agency\":\"JPM Solutions\",\"bucket\":\"Unknown\",\"count\":6},{\"agency\":\"KMRA Group\",\"bucket\":\"0-3 mo\",\"count\":28},{\"agency\":\"KMRA Group\",\"bucket\":\"1-2 yr\",\"count\":589},{\"agency\":\"KMRA Group\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"KMRA Group\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"KMRA Group\",\"bucket\":\"3-6 mo\",\"count\":64},{\"agency\":\"KMRA Group\",\"bucket\":\"6-12 mo\",\"count\":510},{\"agency\":\"KMRA Group\",\"bucket\":\"Unknown\",\"count\":29},{\"agency\":\"Martell Multi\",\"bucket\":\"0-3 mo\",\"count\":21},{\"agency\":\"Martell Multi\",\"bucket\":\"1-2 yr\",\"count\":530},{\"agency\":\"Martell Multi\",\"bucket\":\"2-3 yr\",\"count\":3},{\"agency\":\"Martell Multi\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"Martell Multi\",\"bucket\":\"3-6 mo\",\"count\":28},{\"agency\":\"Martell Multi\",\"bucket\":\"6-12 mo\",\"count\":444},{\"agency\":\"Martell Multi\",\"bucket\":\"Unknown\",\"count\":38},{\"agency\":\"NextGen Health\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"NextGen Health\",\"bucket\":\"1-2 yr\",\"count\":0},{\"agency\":\"NextGen Health\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"NextGen Health\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"NextGen Health\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"NextGen Health\",\"bucket\":\"6-12 mo\",\"count\":5},{\"agency\":\"NextGen Health\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"Origin Insurance\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"Origin Insurance\",\"bucket\":\"1-2 yr\",\"count\":2},{\"agency\":\"Origin Insurance\",\"bucket\":\"2-3 yr\",\"count\":2},{\"agency\":\"Origin Insurance\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"Origin Insurance\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"Origin Insurance\",\"bucket\":\"6-12 mo\",\"count\":1},{\"agency\":\"Origin Insurance\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"Simarova Senior\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"Simarova Senior\",\"bucket\":\"1-2 yr\",\"count\":749},{\"agency\":\"Simarova Senior\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"Simarova Senior\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"Simarova Senior\",\"bucket\":\"3-6 mo\",\"count\":1},{\"agency\":\"Simarova Senior\",\"bucket\":\"6-12 mo\",\"count\":661},{\"agency\":\"Simarova Senior\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"1-2 yr\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"6-12 mo\",\"count\":0},{\"agency\":\"TCS & ASSOCIATES\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"TCS & Associates\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"TCS & Associates\",\"bucket\":\"1-2 yr\",\"count\":432},{\"agency\":\"TCS & Associates\",\"bucket\":\"2-3 yr\",\"count\":5},{\"agency\":\"TCS & Associates\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"TCS & Associates\",\"bucket\":\"3-6 mo\",\"count\":2},{\"agency\":\"TCS & Associates\",\"bucket\":\"6-12 mo\",\"count\":368},{\"agency\":\"TCS & Associates\",\"bucket\":\"Unknown\",\"count\":0},{\"agency\":\"Top Tier Health\",\"bucket\":\"0-3 mo\",\"count\":19},{\"agency\":\"Top Tier Health\",\"bucket\":\"1-2 yr\",\"count\":197},{\"agency\":\"Top Tier Health\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"Top Tier Health\",\"bucket\":\"3+ yr\",\"count\":2},{\"agency\":\"Top Tier Health\",\"bucket\":\"3-6 mo\",\"count\":20},{\"agency\":\"Top Tier Health\",\"bucket\":\"6-12 mo\",\"count\":161},{\"agency\":\"Top Tier Health\",\"bucket\":\"Unknown\",\"count\":12},{\"agency\":\"Unknown\",\"bucket\":\"0-3 mo\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"1-2 yr\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"2-3 yr\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"3+ yr\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"3-6 mo\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"6-12 mo\",\"count\":0},{\"agency\":\"Unknown\",\"bucket\":\"Unknown\",\"count\":0}],\"tenureByState\":[{\"state\":\"AL\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"AL\",\"bucket\":\"1-2 yr\",\"count\":81},{\"state\":\"AL\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"AL\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"AL\",\"bucket\":\"3-6 mo\",\"count\":1},{\"state\":\"AL\",\"bucket\":\"6-12 mo\",\"count\":38},{\"state\":\"AL\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"AZ\",\"bucket\":\"0-3 mo\",\"count\":1},{\"state\":\"AZ\",\"bucket\":\"1-2 yr\",\"count\":91},{\"state\":\"AZ\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"AZ\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"AZ\",\"bucket\":\"3-6 mo\",\"count\":4},{\"state\":\"AZ\",\"bucket\":\"6-12 mo\",\"count\":29},{\"state\":\"AZ\",\"bucket\":\"Unknown\",\"count\":4},{\"state\":\"CA\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"CA\",\"bucket\":\"1-2 yr\",\"count\":36},{\"state\":\"CA\",\"bucket\":\"2-3 yr\",\"count\":1},{\"state\":\"CA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"CA\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"CA\",\"bucket\":\"6-12 mo\",\"count\":8},{\"state\":\"CA\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"CO\",\"bucket\":\"0-3 mo\",\"count\":1},{\"state\":\"CO\",\"bucket\":\"1-2 yr\",\"count\":134},{\"state\":\"CO\",\"bucket\":\"2-3 yr\",\"count\":1},{\"state\":\"CO\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"CO\",\"bucket\":\"3-6 mo\",\"count\":6},{\"state\":\"CO\",\"bucket\":\"6-12 mo\",\"count\":252},{\"state\":\"CO\",\"bucket\":\"Unknown\",\"count\":3},{\"state\":\"CT\",\"bucket\":\"0-3 mo\",\"count\":31},{\"state\":\"CT\",\"bucket\":\"1-2 yr\",\"count\":111},{\"state\":\"CT\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"CT\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"CT\",\"bucket\":\"3-6 mo\",\"count\":16},{\"state\":\"CT\",\"bucket\":\"6-12 mo\",\"count\":320},{\"state\":\"CT\",\"bucket\":\"Unknown\",\"count\":110},{\"state\":\"DE\",\"bucket\":\"0-3 mo\",\"count\":2},{\"state\":\"DE\",\"bucket\":\"1-2 yr\",\"count\":69},{\"state\":\"DE\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"DE\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"DE\",\"bucket\":\"3-6 mo\",\"count\":3},{\"state\":\"DE\",\"bucket\":\"6-12 mo\",\"count\":187},{\"state\":\"DE\",\"bucket\":\"Unknown\",\"count\":4},{\"state\":\"FL\",\"bucket\":\"0-3 mo\",\"count\":25},{\"state\":\"FL\",\"bucket\":\"1-2 yr\",\"count\":2537},{\"state\":\"FL\",\"bucket\":\"2-3 yr\",\"count\":12},{\"state\":\"FL\",\"bucket\":\"3+ yr\",\"count\":2},{\"state\":\"FL\",\"bucket\":\"3-6 mo\",\"count\":55},{\"state\":\"FL\",\"bucket\":\"6-12 mo\",\"count\":1094},{\"state\":\"FL\",\"bucket\":\"Unknown\",\"count\":20},{\"state\":\"GA\",\"bucket\":\"0-3 mo\",\"count\":1},{\"state\":\"GA\",\"bucket\":\"1-2 yr\",\"count\":38},{\"state\":\"GA\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"GA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"GA\",\"bucket\":\"3-6 mo\",\"count\":1},{\"state\":\"GA\",\"bucket\":\"6-12 mo\",\"count\":10},{\"state\":\"GA\",\"bucket\":\"Unknown\",\"count\":3},{\"state\":\"KS\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"KS\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"LA\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"LA\",\"bucket\":\"1-2 yr\",\"count\":10},{\"state\":\"LA\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"LA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"LA\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"LA\",\"bucket\":\"6-12 mo\",\"count\":82},{\"state\":\"LA\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"MA\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"MD\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"ME\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"MI\",\"bucket\":\"0-3 mo\",\"count\":2},{\"state\":\"MI\",\"bucket\":\"1-2 yr\",\"count\":51},{\"state\":\"MI\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"MI\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"MI\",\"bucket\":\"3-6 mo\",\"count\":3},{\"state\":\"MI\",\"bucket\":\"6-12 mo\",\"count\":45},{\"state\":\"MI\",\"bucket\":\"Unknown\",\"count\":1},{\"state\":\"MN\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"MN\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"NC\",\"bucket\":\"0-3 mo\",\"count\":19},{\"state\":\"NC\",\"bucket\":\"1-2 yr\",\"count\":758},{\"state\":\"NC\",\"bucket\":\"2-3 yr\",\"count\":11},{\"state\":\"NC\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"NC\",\"bucket\":\"3-6 mo\",\"count\":31},{\"state\":\"NC\",\"bucket\":\"6-12 mo\",\"count\":397},{\"state\":\"NC\",\"bucket\":\"Unknown\",\"count\":16},{\"state\":\"NE\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"NE\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"NJ\",\"bucket\":\"0-3 mo\",\"count\":157},{\"state\":\"NJ\",\"bucket\":\"1-2 yr\",\"count\":4331},{\"state\":\"NJ\",\"bucket\":\"2-3 yr\",\"count\":31},{\"state\":\"NJ\",\"bucket\":\"3+ yr\",\"count\":15},{\"state\":\"NJ\",\"bucket\":\"3-6 mo\",\"count\":273},{\"state\":\"NJ\",\"bucket\":\"6-12 mo\",\"count\":1688},{\"state\":\"NJ\",\"bucket\":\"Unknown\",\"count\":215},{\"state\":\"NM\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"NM\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"NV\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"NY\",\"bucket\":\"0-3 mo\",\"count\":12},{\"state\":\"NY\",\"bucket\":\"1-2 yr\",\"count\":210},{\"state\":\"NY\",\"bucket\":\"2-3 yr\",\"count\":2},{\"state\":\"NY\",\"bucket\":\"3+ yr\",\"count\":1},{\"state\":\"NY\",\"bucket\":\"3-6 mo\",\"count\":3},{\"state\":\"NY\",\"bucket\":\"6-12 mo\",\"count\":163},{\"state\":\"NY\",\"bucket\":\"Unknown\",\"count\":2},{\"state\":\"OH\",\"bucket\":\"0-3 mo\",\"count\":2},{\"state\":\"OH\",\"bucket\":\"1-2 yr\",\"count\":75},{\"state\":\"OH\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"OH\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"OH\",\"bucket\":\"3-6 mo\",\"count\":1},{\"state\":\"OH\",\"bucket\":\"6-12 mo\",\"count\":136},{\"state\":\"OH\",\"bucket\":\"Unknown\",\"count\":54},{\"state\":\"OK\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"OK\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"PA\",\"bucket\":\"0-3 mo\",\"count\":32},{\"state\":\"PA\",\"bucket\":\"1-2 yr\",\"count\":1378},{\"state\":\"PA\",\"bucket\":\"2-3 yr\",\"count\":5},{\"state\":\"PA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"PA\",\"bucket\":\"3-6 mo\",\"count\":54},{\"state\":\"PA\",\"bucket\":\"6-12 mo\",\"count\":1174},{\"state\":\"PA\",\"bucket\":\"Unknown\",\"count\":22},{\"state\":\"PR\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"PR\",\"bucket\":\"1-2 yr\",\"count\":1},{\"state\":\"PR\",\"bucket\":\"2-3 yr\",\"count\":1},{\"state\":\"PR\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"PR\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"PR\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"PR\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"RI\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"RI\",\"bucket\":\"1-2 yr\",\"count\":113},{\"state\":\"RI\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"RI\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"RI\",\"bucket\":\"3-6 mo\",\"count\":6},{\"state\":\"RI\",\"bucket\":\"6-12 mo\",\"count\":280},{\"state\":\"RI\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"SC\",\"bucket\":\"0-3 mo\",\"count\":1},{\"state\":\"SC\",\"bucket\":\"1-2 yr\",\"count\":26},{\"state\":\"SC\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"SC\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"SC\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"SC\",\"bucket\":\"6-12 mo\",\"count\":16},{\"state\":\"SC\",\"bucket\":\"Unknown\",\"count\":1},{\"state\":\"TN\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"TN\",\"bucket\":\"1-2 yr\",\"count\":15},{\"state\":\"TN\",\"bucket\":\"2-3 yr\",\"count\":6},{\"state\":\"TN\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"TN\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"TN\",\"bucket\":\"6-12 mo\",\"count\":14},{\"state\":\"TN\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"TX\",\"bucket\":\"0-3 mo\",\"count\":26},{\"state\":\"TX\",\"bucket\":\"1-2 yr\",\"count\":1962},{\"state\":\"TX\",\"bucket\":\"2-3 yr\",\"count\":19},{\"state\":\"TX\",\"bucket\":\"3+ yr\",\"count\":1},{\"state\":\"TX\",\"bucket\":\"3-6 mo\",\"count\":38},{\"state\":\"TX\",\"bucket\":\"6-12 mo\",\"count\":957},{\"state\":\"TX\",\"bucket\":\"Unknown\",\"count\":32},{\"state\":\"VA\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"VA\",\"bucket\":\"1-2 yr\",\"count\":196},{\"state\":\"VA\",\"bucket\":\"2-3 yr\",\"count\":2},{\"state\":\"VA\",\"bucket\":\"3+ yr\",\"count\":1},{\"state\":\"VA\",\"bucket\":\"3-6 mo\",\"count\":12},{\"state\":\"VA\",\"bucket\":\"6-12 mo\",\"count\":216},{\"state\":\"VA\",\"bucket\":\"Unknown\",\"count\":1},{\"state\":\"WA\",\"bucket\":\"0-3 mo\",\"count\":1},{\"state\":\"WA\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"WA\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"WA\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"WA\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"WA\",\"bucket\":\"6-12 mo\",\"count\":0},{\"state\":\"WA\",\"bucket\":\"Unknown\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"0-3 mo\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"1-2 yr\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"2-3 yr\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"3+ yr\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"3-6 mo\",\"count\":0},{\"state\":\"WI\",\"bucket\":\"6-12 mo\",\"count\":6},{\"state\":\"WI\",\"bucket\":\"Unknown\",\"count\":0}]}");

// ── FIPS → BOB members (real data from ACM_BOB_04-28-26.xlsx, all 776 counties) ──
const FIPS_BOB={
  "01003":{"m":5,"c":"Baldwin","s":"AL"},
  "01015":{"m":3,"c":"Calhoun","s":"AL"},
  "01025":{"m":4,"c":"Clarke","s":"AL"},
  "01043":{"m":4,"c":"Cullman","s":"AL"},
  "01045":{"m":4,"c":"Dale","s":"AL"},
  "01047":{"m":5,"c":"Dallas","s":"AL"},
  "01073":{"m":13,"c":"Jefferson","s":"AL"},
  "01089":{"m":7,"c":"Madison","s":"AL"},
  "01097":{"m":8,"c":"Mobile","s":"AL"},
  "01101":{"m":18,"c":"Montgomery","s":"AL"},
  "01117":{"m":6,"c":"Shelby","s":"AL"},
  "04003":{"m":2,"c":"Cochise","s":"AZ"},
  "04013":{"m":88,"c":"Maricopa","s":"AZ"},
  "04015":{"m":3,"c":"Mohave","s":"AZ"},
  "04019":{"m":33,"c":"Pima","s":"AZ"},
  "04021":{"m":17,"c":"Pinal","s":"AZ"},
  "04027":{"m":4,"c":"Yuma","s":"AZ"},
  "06031":{"m":4,"c":"Kings","s":"CA"},
  "06037":{"m":29,"c":"Los Angeles","s":"CA"},
  "06059":{"m":4,"c":"Orange","s":"CA"},
  "06065":{"m":5,"c":"Riverside","s":"CA"},
  "06073":{"m":3,"c":"San Diego","s":"CA"},
  "08001":{"m":28,"c":"Adams","s":"CO"},
  "08005":{"m":25,"c":"Arapahoe","s":"CO"},
  "08013":{"m":7,"c":"Boulder","s":"CO"},
  "08029":{"m":18,"c":"Delta","s":"CO"},
  "08031":{"m":24,"c":"Denver","s":"CO"},
  "08041":{"m":37,"c":"El Paso","s":"CO"},
  "08045":{"m":26,"c":"Garfield","s":"CO"},
  "08059":{"m":9,"c":"Jefferson","s":"CO"},
  "08069":{"m":21,"c":"Larimer","s":"CO"},
  "08077":{"m":67,"c":"Mesa","s":"CO"},
  "08085":{"m":19,"c":"Montrose","s":"CO"},
  "08101":{"m":28,"c":"Pueblo","s":"CO"},
  "08123":{"m":34,"c":"Weld","s":"CO"},
  "09001":{"m":176,"c":"Fairfield","s":"CT"},
  "09003":{"m":98,"c":"Hartford","s":"CT"},
  "09005":{"m":5,"c":"Litchfield","s":"CT"},
  "09007":{"m":3,"c":"Middlesex","s":"CT"},
  "09009":{"m":122,"c":"New Haven","s":"CT"},
  "09011":{"m":17,"c":"New London","s":"CT"},
  "09013":{"m":3,"c":"Tolland","s":"CT"},
  "09015":{"m":12,"c":"Windham","s":"CT"},
  "10001":{"m":59,"c":"Kent","s":"DE"},
  "10003":{"m":159,"c":"New Castle","s":"DE"},
  "10005":{"m":66,"c":"Sussex","s":"DE"},
  "12001":{"m":30,"c":"Alachua","s":"FL"},
  "12003":{"m":8,"c":"Baker","s":"FL"},
  "12005":{"m":4,"c":"Bay","s":"FL"},
  "12007":{"m":6,"c":"Bradford","s":"FL"},
  "12009":{"m":167,"c":"Brevard","s":"FL"},
  "12011":{"m":141,"c":"Broward","s":"FL"},
  "12013":{"m":1,"c":"Calhoun","s":"FL"},
  "12015":{"m":28,"c":"Charlotte","s":"FL"},
  "12017":{"m":24,"c":"Citrus","s":"FL"},
  "12019":{"m":53,"c":"Clay","s":"FL"},
  "12021":{"m":98,"c":"Collier","s":"FL"},
  "12023":{"m":16,"c":"Columbia","s":"FL"},
  "12027":{"m":4,"c":"De Soto","s":"FL"},
  "12029":{"m":2,"c":"Dixie","s":"FL"},
  "12031":{"m":232,"c":"Duval","s":"FL"},
  "12033":{"m":18,"c":"Escambia","s":"FL"},
  "12035":{"m":11,"c":"Flagler","s":"FL"},
  "12039":{"m":3,"c":"Gadsden","s":"FL"},
  "12041":{"m":2,"c":"Gilchrist","s":"FL"},
  "12043":{"m":6,"c":"Glades","s":"FL"},
  "12047":{"m":9,"c":"Hamilton","s":"FL"},
  "12049":{"m":6,"c":"Hardee","s":"FL"},
  "12051":{"m":26,"c":"Hendry","s":"FL"},
  "12053":{"m":73,"c":"Hernando","s":"FL"},
  "12055":{"m":55,"c":"Highlands","s":"FL"},
  "12057":{"m":347,"c":"Hillsborough","s":"FL"},
  "12059":{"m":2,"c":"Holmes","s":"FL"},
  "12061":{"m":31,"c":"Indian River","s":"FL"},
  "12063":{"m":7,"c":"Jackson","s":"FL"},
  "12065":{"m":2,"c":"Jefferson","s":"FL"},
  "12067":{"m":2,"c":"Lafayette","s":"FL"},
  "12069":{"m":127,"c":"Lake","s":"FL"},
  "12071":{"m":203,"c":"Lee","s":"FL"},
  "12073":{"m":27,"c":"Leon","s":"FL"},
  "12075":{"m":12,"c":"Levy","s":"FL"},
  "12077":{"m":1,"c":"Liberty","s":"FL"},
  "12079":{"m":5,"c":"Madison","s":"FL"},
  "12081":{"m":63,"c":"Manatee","s":"FL"},
  "12083":{"m":242,"c":"Marion","s":"FL"},
  "12085":{"m":5,"c":"Martin","s":"FL"},
  "12086":{"m":437,"c":"Miami-Dade","s":"FL"},
  "12089":{"m":13,"c":"Nassau","s":"FL"},
  "12091":{"m":11,"c":"Okaloosa","s":"FL"},
  "12093":{"m":19,"c":"Okeechobee","s":"FL"},
  "12095":{"m":336,"c":"Orange","s":"FL"},
  "12097":{"m":142,"c":"Osceola","s":"FL"},
  "12099":{"m":70,"c":"Palm Beach","s":"FL"},
  "12101":{"m":129,"c":"Pasco","s":"FL"},
  "12103":{"m":140,"c":"Pinellas","s":"FL"},
  "12105":{"m":257,"c":"Polk","s":"FL"},
  "12107":{"m":17,"c":"Putnam","s":"FL"},
  "12109":{"m":22,"c":"Saint Johns","s":"FL"},
  "12111":{"m":66,"c":"Saint Lucie","s":"FL"},
  "12113":{"m":2,"c":"Santa Rosa","s":"FL"},
  "12115":{"m":60,"c":"Sarasota","s":"FL"},
  "12117":{"m":112,"c":"Seminole","s":"FL"},
  "12119":{"m":22,"c":"Sumter","s":"FL"},
  "12121":{"m":18,"c":"Suwannee","s":"FL"},
  "12123":{"m":5,"c":"Taylor","s":"FL"},
  "12125":{"m":7,"c":"Union","s":"FL"},
  "12127":{"m":143,"c":"Volusia","s":"FL"},
  "12131":{"m":3,"c":"Walton","s":"FL"},
  "12133":{"m":4,"c":"Washington","s":"FL"},
  "13121":{"m":3,"c":"Fulton","s":"GA"},
  "13131":{"m":10,"c":"Grady","s":"GA"},
  "13135":{"m":12,"c":"Gwinnett","s":"GA"},
  "13313":{"m":3,"c":"Whitfield","s":"GA"},
  "22001":{"m":5,"c":"Acadia","s":"LA"},
  "22017":{"m":5,"c":"Caddo","s":"LA"},
  "22033":{"m":5,"c":"East Baton Rouge","s":"LA"},
  "22051":{"m":11,"c":"Jefferson","s":"LA"},
  "22055":{"m":10,"c":"Lafayette","s":"LA"},
  "22057":{"m":5,"c":"Lafourche","s":"LA"},
  "22071":{"m":13,"c":"Orleans","s":"LA"},
  "22109":{"m":7,"c":"Terrebonne","s":"LA"},
  "26025":{"m":4,"c":"Calhoun","s":"MI"},
  "26077":{"m":5,"c":"Kalamazoo","s":"MI"},
  "26081":{"m":18,"c":"Kent","s":"MI"},
  "26125":{"m":32,"c":"Oakland","s":"MI"},
  "26159":{"m":6,"c":"Van Buren","s":"MI"},
  "26163":{"m":31,"c":"Wayne","s":"MI"},
  "34001":{"m":106,"c":"Atlantic","s":"NJ"},
  "34003":{"m":559,"c":"Bergen","s":"NJ"},
  "34005":{"m":178,"c":"Burlington","s":"NJ"},
  "34007":{"m":272,"c":"Camden","s":"NJ"},
  "34009":{"m":11,"c":"Cape May","s":"NJ"},
  "34011":{"m":72,"c":"Cumberland","s":"NJ"},
  "34013":{"m":754,"c":"Essex","s":"NJ"},
  "34015":{"m":64,"c":"Gloucester","s":"NJ"},
  "34017":{"m":1477,"c":"Hudson","s":"NJ"},
  "34019":{"m":38,"c":"Hunterdon","s":"NJ"},
  "34021":{"m":196,"c":"Mercer","s":"NJ"},
  "34023":{"m":622,"c":"Middlesex","s":"NJ"},
  "34025":{"m":203,"c":"Monmouth","s":"NJ"},
  "34027":{"m":270,"c":"Morris","s":"NJ"},
  "34029":{"m":236,"c":"Ocean","s":"NJ"},
  "34031":{"m":453,"c":"Passaic","s":"NJ"},
  "34033":{"m":26,"c":"Salem","s":"NJ"},
  "34035":{"m":134,"c":"Somerset","s":"NJ"},
  "34037":{"m":69,"c":"Sussex","s":"NJ"},
  "34039":{"m":577,"c":"Union","s":"NJ"},
  "34041":{"m":78,"c":"Warren","s":"NJ"},
  "36005":{"m":59,"c":"Bronx","s":"NY"},
  "36013":{"m":6,"c":"Chautauqua","s":"NY"},
  "36027":{"m":5,"c":"Dutchess","s":"NY"},
  "36029":{"m":7,"c":"Erie","s":"NY"},
  "36039":{"m":6,"c":"Greene","s":"NY"},
  "36045":{"m":5,"c":"Jefferson","s":"NY"},
  "36047":{"m":54,"c":"Kings","s":"NY"},
  "36053":{"m":7,"c":"Madison","s":"NY"},
  "36061":{"m":43,"c":"New York","s":"NY"},
  "36065":{"m":7,"c":"Oneida","s":"NY"},
  "36067":{"m":5,"c":"Onondaga","s":"NY"},
  "36071":{"m":10,"c":"Orange","s":"NY"},
  "36081":{"m":34,"c":"Queens","s":"NY"},
  "36083":{"m":8,"c":"Rensselaer","s":"NY"},
  "36085":{"m":21,"c":"Richmond","s":"NY"},
  "36087":{"m":8,"c":"Rockland","s":"NY"},
  "36093":{"m":12,"c":"Schenectady","s":"NY"},
  "36101":{"m":7,"c":"Steuben","s":"NY"},
  "36113":{"m":8,"c":"Warren","s":"NY"},
  "36115":{"m":8,"c":"Washington","s":"NY"},
  "36119":{"m":35,"c":"Westchester","s":"NY"},
  "37001":{"m":60,"c":"Alamance","s":"NC"},
  "37003":{"m":6,"c":"Alexander","s":"NC"},
  "37005":{"m":2,"c":"Alleghany","s":"NC"},
  "37007":{"m":3,"c":"Anson","s":"NC"},
  "37009":{"m":2,"c":"Ashe","s":"NC"},
  "37013":{"m":3,"c":"Beaufort","s":"NC"},
  "37015":{"m":3,"c":"Bertie","s":"NC"},
  "37017":{"m":5,"c":"Bladen","s":"NC"},
  "37019":{"m":15,"c":"Brunswick","s":"NC"},
  "37021":{"m":12,"c":"Buncombe","s":"NC"},
  "37023":{"m":2,"c":"Burke","s":"NC"},
  "37025":{"m":27,"c":"Cabarrus","s":"NC"},
  "37027":{"m":7,"c":"Caldwell","s":"NC"},
  "37031":{"m":6,"c":"Carteret","s":"NC"},
  "37033":{"m":7,"c":"Caswell","s":"NC"},
  "37035":{"m":17,"c":"Catawba","s":"NC"},
  "37037":{"m":5,"c":"Chatham","s":"NC"},
  "37039":{"m":2,"c":"Cherokee","s":"NC"},
  "37041":{"m":1,"c":"Chowan","s":"NC"},
  "37043":{"m":2,"c":"Clay","s":"NC"},
  "37045":{"m":9,"c":"Cleveland","s":"NC"},
  "37047":{"m":2,"c":"Columbus","s":"NC"},
  "37049":{"m":8,"c":"Craven","s":"NC"},
  "37051":{"m":82,"c":"Cumberland","s":"NC"},
  "37057":{"m":22,"c":"Davidson","s":"NC"},
  "37059":{"m":3,"c":"Davie","s":"NC"},
  "37061":{"m":10,"c":"Duplin","s":"NC"},
  "37063":{"m":16,"c":"Durham","s":"NC"},
  "37065":{"m":2,"c":"Edgecombe","s":"NC"},
  "37067":{"m":69,"c":"Forsyth","s":"NC"},
  "37069":{"m":13,"c":"Franklin","s":"NC"},
  "37071":{"m":60,"c":"Gaston","s":"NC"},
  "37075":{"m":3,"c":"Graham","s":"NC"},
  "37077":{"m":1,"c":"Granville","s":"NC"},
  "37079":{"m":1,"c":"Greene","s":"NC"},
  "37081":{"m":61,"c":"Guilford","s":"NC"},
  "37083":{"m":5,"c":"Halifax","s":"NC"},
  "37085":{"m":22,"c":"Harnett","s":"NC"},
  "37087":{"m":2,"c":"Haywood","s":"NC"},
  "37089":{"m":35,"c":"Henderson","s":"NC"},
  "37091":{"m":1,"c":"Hertford","s":"NC"},
  "37093":{"m":14,"c":"Hoke","s":"NC"},
  "37097":{"m":18,"c":"Iredell","s":"NC"},
  "37101":{"m":54,"c":"Johnston","s":"NC"},
  "37103":{"m":3,"c":"Jones","s":"NC"},
  "37105":{"m":20,"c":"Lee","s":"NC"},
  "37107":{"m":3,"c":"Lenoir","s":"NC"},
  "37109":{"m":11,"c":"Lincoln","s":"NC"},
  "37111":{"m":3,"c":"Mcdowell","s":"NC"},
  "37113":{"m":3,"c":"Macon","s":"NC"},
  "37115":{"m":1,"c":"Madison","s":"NC"},
  "37117":{"m":1,"c":"Martin","s":"NC"},
  "37119":{"m":169,"c":"Mecklenburg","s":"NC"},
  "37121":{"m":2,"c":"Mitchell","s":"NC"},
  "37123":{"m":1,"c":"Montgomery","s":"NC"},
  "37125":{"m":7,"c":"Moore","s":"NC"},
  "37127":{"m":17,"c":"Nash","s":"NC"},
  "37129":{"m":2,"c":"New Hanover","s":"NC"},
  "37131":{"m":2,"c":"Northampton","s":"NC"},
  "37133":{"m":19,"c":"Onslow","s":"NC"},
  "37135":{"m":10,"c":"Orange","s":"NC"},
  "37139":{"m":4,"c":"Pasquotank","s":"NC"},
  "37141":{"m":5,"c":"Pender","s":"NC"},
  "37145":{"m":1,"c":"Person","s":"NC"},
  "37147":{"m":17,"c":"Pitt","s":"NC"},
  "37149":{"m":2,"c":"Polk","s":"NC"},
  "37151":{"m":33,"c":"Randolph","s":"NC"},
  "37153":{"m":1,"c":"Richmond","s":"NC"},
  "37155":{"m":9,"c":"Robeson","s":"NC"},
  "37157":{"m":4,"c":"Rockingham","s":"NC"},
  "37159":{"m":16,"c":"Rowan","s":"NC"},
  "37161":{"m":4,"c":"Rutherford","s":"NC"},
  "37163":{"m":10,"c":"Sampson","s":"NC"},
  "37165":{"m":1,"c":"Scotland","s":"NC"},
  "37167":{"m":8,"c":"Stanly","s":"NC"},
  "37169":{"m":2,"c":"Stokes","s":"NC"},
  "37171":{"m":9,"c":"Surry","s":"NC"},
  "37175":{"m":1,"c":"Transylvania","s":"NC"},
  "37179":{"m":17,"c":"Union","s":"NC"},
  "37183":{"m":113,"c":"Wake","s":"NC"},
  "37185":{"m":1,"c":"Warren","s":"NC"},
  "37189":{"m":1,"c":"Watauga","s":"NC"},
  "37191":{"m":22,"c":"Wayne","s":"NC"},
  "37193":{"m":8,"c":"Wilkes","s":"NC"},
  "37195":{"m":17,"c":"Wilson","s":"NC"},
  "37197":{"m":3,"c":"Yadkin","s":"NC"},
  "37199":{"m":10,"c":"Yancey","s":"NC"},
  "39007":{"m":25,"c":"Ashtabula","s":"OH"},
  "39017":{"m":15,"c":"Butler","s":"OH"},
  "39025":{"m":11,"c":"Clermont","s":"OH"},
  "39035":{"m":72,"c":"Cuyahoga","s":"OH"},
  "39049":{"m":28,"c":"Franklin","s":"OH"},
  "39087":{"m":17,"c":"Lawrence","s":"OH"},
  "39093":{"m":63,"c":"Lorain","s":"OH"},
  "39095":{"m":11,"c":"Lucas","s":"OH"},
  "39099":{"m":20,"c":"Mahoning","s":"OH"},
  "39153":{"m":15,"c":"Summit","s":"OH"},
  "39155":{"m":9,"c":"Trumbull","s":"OH"},
  "42001":{"m":3,"c":"Adams","s":"PA"},
  "42003":{"m":165,"c":"Allegheny","s":"PA"},
  "42005":{"m":27,"c":"Armstrong","s":"PA"},
  "42007":{"m":46,"c":"Beaver","s":"PA"},
  "42009":{"m":24,"c":"Bedford","s":"PA"},
  "42011":{"m":480,"c":"Berks","s":"PA"},
  "42013":{"m":22,"c":"Blair","s":"PA"},
  "42017":{"m":54,"c":"Bucks","s":"PA"},
  "42019":{"m":41,"c":"Butler","s":"PA"},
  "42021":{"m":34,"c":"Cambria","s":"PA"},
  "42025":{"m":2,"c":"Carbon","s":"PA"},
  "42029":{"m":82,"c":"Chester","s":"PA"},
  "42031":{"m":16,"c":"Clarion","s":"PA"},
  "42039":{"m":34,"c":"Crawford","s":"PA"},
  "42041":{"m":36,"c":"Cumberland","s":"PA"},
  "42043":{"m":73,"c":"Dauphin","s":"PA"},
  "42045":{"m":26,"c":"Delaware","s":"PA"},
  "42047":{"m":7,"c":"Elk","s":"PA"},
  "42049":{"m":119,"c":"Erie","s":"PA"},
  "42051":{"m":71,"c":"Fayette","s":"PA"},
  "42053":{"m":7,"c":"Forest","s":"PA"},
  "42059":{"m":41,"c":"Greene","s":"PA"},
  "42061":{"m":2,"c":"Huntingdon","s":"PA"},
  "42063":{"m":11,"c":"Indiana","s":"PA"},
  "42065":{"m":8,"c":"Jefferson","s":"PA"},
  "42069":{"m":72,"c":"Lackawanna","s":"PA"},
  "42071":{"m":212,"c":"Lancaster","s":"PA"},
  "42073":{"m":38,"c":"Lawrence","s":"PA"},
  "42075":{"m":34,"c":"Lebanon","s":"PA"},
  "42077":{"m":163,"c":"Lehigh","s":"PA"},
  "42079":{"m":139,"c":"Luzerne","s":"PA"},
  "42083":{"m":4,"c":"Mckean","s":"PA"},
  "42085":{"m":35,"c":"Mercer","s":"PA"},
  "42089":{"m":49,"c":"Monroe","s":"PA"},
  "42091":{"m":35,"c":"Montgomery","s":"PA"},
  "42095":{"m":26,"c":"Northampton","s":"PA"},
  "42099":{"m":2,"c":"Perry","s":"PA"},
  "42101":{"m":75,"c":"Philadelphia","s":"PA"},
  "42103":{"m":4,"c":"Pike","s":"PA"},
  "42107":{"m":8,"c":"Schuylkill","s":"PA"},
  "42111":{"m":28,"c":"Somerset","s":"PA"},
  "42115":{"m":3,"c":"Susquehanna","s":"PA"},
  "42117":{"m":4,"c":"Tioga","s":"PA"},
  "42121":{"m":54,"c":"Venango","s":"PA"},
  "42123":{"m":29,"c":"Warren","s":"PA"},
  "42125":{"m":57,"c":"Washington","s":"PA"},
  "42127":{"m":2,"c":"Wayne","s":"PA"},
  "42129":{"m":122,"c":"Westmoreland","s":"PA"},
  "42133":{"m":97,"c":"York","s":"PA"},
  "44001":{"m":7,"c":"Bristol","s":"RI"},
  "44003":{"m":42,"c":"Kent","s":"RI"},
  "44005":{"m":25,"c":"Newport","s":"RI"},
  "44007":{"m":313,"c":"Providence","s":"RI"},
  "44009":{"m":24,"c":"Washington","s":"RI"},
  "45013":{"m":12,"c":"Beaufort","s":"SC"},
  "45045":{"m":8,"c":"Greenville","s":"SC"},
  "45051":{"m":4,"c":"Horry","s":"SC"},
  "45057":{"m":3,"c":"Lancaster","s":"SC"},
  "47037":{"m":4,"c":"Davidson","s":"TN"},
  "47149":{"m":4,"c":"Rutherford","s":"TN"},
  "47157":{"m":3,"c":"Shelby","s":"TN"},
  "48003":{"m":5,"c":"Andrews","s":"TX"},
  "48005":{"m":13,"c":"Angelina","s":"TX"},
  "48007":{"m":6,"c":"Aransas","s":"TX"},
  "48013":{"m":13,"c":"Atascosa","s":"TX"},
  "48021":{"m":48,"c":"Bastrop","s":"TX"},
  "48027":{"m":27,"c":"Bell","s":"TX"},
  "48029":{"m":496,"c":"Bexar","s":"TX"},
  "48039":{"m":59,"c":"Brazoria","s":"TX"},
  "48041":{"m":8,"c":"Brazos","s":"TX"},
  "48047":{"m":5,"c":"Brooks","s":"TX"},
  "48053":{"m":9,"c":"Burnet","s":"TX"},
  "48055":{"m":13,"c":"Caldwell","s":"TX"},
  "48061":{"m":98,"c":"Cameron","s":"TX"},
  "48073":{"m":8,"c":"Cherokee","s":"TX"},
  "48085":{"m":19,"c":"Collin","s":"TX"},
  "48091":{"m":22,"c":"Comal","s":"TX"},
  "48113":{"m":111,"c":"Dallas","s":"TX"},
  "48121":{"m":11,"c":"Denton","s":"TX"},
  "48127":{"m":7,"c":"Dimmit","s":"TX"},
  "48135":{"m":26,"c":"Ector","s":"TX"},
  "48139":{"m":7,"c":"Ellis","s":"TX"},
  "48141":{"m":37,"c":"El Paso","s":"TX"},
  "48157":{"m":109,"c":"Fort Bend","s":"TX"},
  "48167":{"m":73,"c":"Galveston","s":"TX"},
  "48171":{"m":8,"c":"Gillespie","s":"TX"},
  "48177":{"m":17,"c":"Gonzales","s":"TX"},
  "48181":{"m":9,"c":"Grayson","s":"TX"},
  "48183":{"m":8,"c":"Gregg","s":"TX"},
  "48187":{"m":26,"c":"Guadalupe","s":"TX"},
  "48201":{"m":728,"c":"Harris","s":"TX"},
  "48203":{"m":7,"c":"Harrison","s":"TX"},
  "48209":{"m":42,"c":"Hays","s":"TX"},
  "48213":{"m":21,"c":"Henderson","s":"TX"},
  "48215":{"m":102,"c":"Hidalgo","s":"TX"},
  "48227":{"m":5,"c":"Howard","s":"TX"},
  "48245":{"m":5,"c":"Jefferson","s":"TX"},
  "48251":{"m":15,"c":"Johnson","s":"TX"},
  "48257":{"m":14,"c":"Kaufman","s":"TX"},
  "48259":{"m":7,"c":"Kendall","s":"TX"},
  "48273":{"m":6,"c":"Kleberg","s":"TX"},
  "48303":{"m":8,"c":"Lubbock","s":"TX"},
  "48309":{"m":11,"c":"Mclennan","s":"TX"},
  "48323":{"m":28,"c":"Maverick","s":"TX"},
  "48325":{"m":9,"c":"Medina","s":"TX"},
  "48329":{"m":29,"c":"Midland","s":"TX"},
  "48331":{"m":5,"c":"Milam","s":"TX"},
  "48339":{"m":51,"c":"Montgomery","s":"TX"},
  "48347":{"m":6,"c":"Nacogdoches","s":"TX"},
  "48355":{"m":29,"c":"Nueces","s":"TX"},
  "48409":{"m":17,"c":"San Patricio","s":"TX"},
  "48423":{"m":31,"c":"Smith","s":"TX"},
  "48427":{"m":79,"c":"Starr","s":"TX"},
  "48439":{"m":116,"c":"Tarrant","s":"TX"},
  "48453":{"m":189,"c":"Travis","s":"TX"},
  "48467":{"m":8,"c":"Van Zandt","s":"TX"},
  "48473":{"m":6,"c":"Waller","s":"TX"},
  "48479":{"m":108,"c":"Webb","s":"TX"},
  "48489":{"m":6,"c":"Willacy","s":"TX"},
  "48491":{"m":82,"c":"Williamson","s":"TX"},
  "48493":{"m":13,"c":"Wilson","s":"TX"},
  "48499":{"m":7,"c":"Wood","s":"TX"},
  "48505":{"m":19,"c":"Zapata","s":"TX"},
  "48507":{"m":7,"c":"Zavala","s":"TX"},
  "51013":{"m":8,"c":"Arlington","s":"VA"},
  "51041":{"m":73,"c":"Chesterfield","s":"VA"},
  "51059":{"m":31,"c":"Fairfax","s":"VA"},
  "51087":{"m":16,"c":"Henrico","s":"VA"},
  "51107":{"m":13,"c":"Loudoun","s":"VA"},
  "51153":{"m":45,"c":"Prince William","s":"VA"},
  "51177":{"m":9,"c":"Spotsylvania","s":"VA"},
  "51179":{"m":11,"c":"Stafford","s":"VA"},
  "51760":{"m":37,"c":"Richmond City","s":"VA"},
  "51810":{"m":26,"c":"Virginia Beach City","s":"VA"},
  "55009":{"m":4,"c":"Brown","s":"WI"},
  "55021":{"m":1,"c":"Columbia","s":"WI"},
  "55133":{"m":1,"c":"Waukesha","s":"WI"},
};

// ── STATE-LEVEL BOB ──
const BOB={AL:{m:120,a:6}, AZ:{m:129,a:11}, CA:{m:45,a:8}, CO:{m:397,a:23}, CT:{m:590,a:20}, DE:{m:265,a:17}, FL:{m:3749,a:81}, GA:{m:53,a:11}, LA:{m:92,a:6}, MI:{m:102,a:11}, NC:{m:1233,a:35}, NJ:{m:6714,a:105}, NY:{m:393,a:31}, OH:{m:269,a:17}, PA:{m:2683,a:55}, PR:{m:2,a:1}, RI:{m:399,a:13}, SC:{m:44,a:7}, TN:{m:35,a:9}, TX:{m:3039,a:62}, VA:{m:428,a:20}, WA:{m:1,a:1}, WI:{m:6,a:2}};

const ELIGIBLE_ST={NJ:1800000,FL:5000000,TX:4200000,PA:2800000,NC:2200000,VA:1700000,CO:1100000,CT:800000,RI:250000,NY:3800000,OH:2400000,DE:220000,AZ:1600000,AL:1100000,MI:2200000,LA:900000,CA:6600000,GA:1900000,SC:1100000,TN:1500000,WI:1300000};

const MONTHLY_BY_STATE = {
  AL:{"2025-01":25, "2025-03":1, "2025-04":2, "2025-05":1, "2025-06":3, "2025-07":3, "2025-08":13, "2025-09":8, "2025-10":21, "2025-11":14, "2026-01":28, "2026-02":7, "2026-03":2, "2026-04":2},
  AZ:{"2024-01":1, "2025-01":31, "2025-02":7, "2025-03":11, "2025-04":7, "2025-06":7, "2025-07":11, "2025-08":7, "2025-09":12, "2025-10":5, "2025-11":8, "2025-12":5, "2026-01":27, "2026-02":6, "2026-03":2, "2026-04":1, "2026-06":1},
  CA:{"2024-09":1, "2025-01":27, "2025-02":5, "2025-05":2, "2025-06":2, "2025-07":2, "2025-08":3, "2025-09":1, "2025-10":2, "2026-01":5, "2026-02":2, "2026-03":1, "2026-04":1},
  CO:{"2024-02":1, "2025-01":36, "2025-03":5, "2025-04":6, "2025-05":20, "2025-06":8, "2025-07":2, "2025-08":3, "2025-09":23, "2025-10":25, "2025-11":16, "2025-12":7, "2026-01":184, "2026-02":62, "2026-03":11, "2026-04":7, "2026-05":1},
  CT:{"2025-01":42, "2025-02":3, "2025-04":2, "2025-05":6, "2025-06":9, "2025-07":4, "2025-08":19, "2025-09":14, "2025-10":19, "2025-11":9, "2025-12":8, "2026-01":218, "2026-02":57, "2026-03":17, "2026-04":6, "2026-05":2, "2026-07":1},
  DE:{"2025-01":32, "2025-02":4, "2025-03":3, "2025-04":3, "2025-05":5, "2025-06":2, "2025-07":5, "2025-08":3, "2025-09":6, "2025-10":5, "2025-11":4, "2026-01":190, "2026-02":4, "2026-03":6, "2026-04":11, "2026-06":1},
  FL:{"2023-11":1, "2024-01":2, "2024-03":1, "2024-05":1, "2024-09":1, "2025-01":911, "2025-02":62, "2025-03":127, "2025-04":153, "2025-05":257, "2025-06":326, "2025-07":210, "2025-08":218, "2025-09":215, "2025-10":242, "2025-11":154, "2025-12":68, "2026-01":911, "2026-02":153, "2026-03":57, "2026-04":46, "2026-05":18},
  GA:{"2025-01":8, "2025-02":1, "2025-03":1, "2025-04":2, "2025-05":2, "2025-06":9, "2025-07":6, "2025-08":8, "2025-09":5, "2025-10":3, "2026-01":9, "2026-02":2, "2026-04":3},
  LA:{"2025-01":1, "2025-09":1, "2025-11":8, "2026-01":53, "2026-02":23, "2026-03":10, "2026-04":6},
  MI:{"2025-01":7, "2025-02":4, "2025-03":4, "2025-04":6, "2025-05":9, "2025-06":5, "2025-07":4, "2025-08":6, "2025-09":11, "2025-10":3, "2025-11":3, "2025-12":1, "2026-01":23, "2026-02":4, "2026-04":13, "2026-05":4},
  NC:{"2024-01":1, "2024-07":2, "2024-08":1, "2024-09":1, "2025-01":418, "2025-02":17, "2025-03":40, "2025-04":78, "2025-05":60, "2025-06":83, "2025-07":35, "2025-08":24, "2025-09":49, "2025-10":28, "2025-11":37, "2025-12":11, "2026-01":266, "2026-02":77, "2026-03":28, "2026-04":28, "2026-05":10},
  NJ:{"2023-01":4, "2023-11":1, "2024-01":4, "2024-03":1, "2024-06":4, "2024-07":3, "2024-08":1, "2025-01":2942, "2025-02":141, "2025-03":214, "2025-04":257, "2025-05":190, "2025-06":218, "2025-07":183, "2025-08":203, "2025-09":203, "2025-10":131, "2025-11":124, "2025-12":59, "2026-01":885, "2026-02":220, "2026-03":144, "2026-04":185, "2026-05":77, "2026-06":1},
  NY:{"2024-01":1, "2024-07":1, "2025-01":112, "2025-02":15, "2025-03":14, "2025-04":5, "2025-05":9, "2025-06":9, "2025-07":15, "2025-08":15, "2025-09":19, "2025-10":9, "2025-11":6, "2025-12":3, "2026-01":120, "2026-02":29, "2026-03":6, "2026-04":8, "2026-05":1},
  OH:{"2025-01":24, "2025-02":3, "2025-03":1, "2025-04":1, "2025-05":3, "2025-06":7, "2025-07":3, "2025-08":7, "2025-09":6, "2025-10":1, "2025-11":34, "2025-12":28, "2026-01":185, "2026-02":60, "2026-03":10, "2026-04":4, "2026-05":2},
  PA:{"2024-07":1, "2024-09":1, "2024-11":1, "2025-01":483, "2025-02":51, "2025-03":85, "2025-04":121, "2025-05":103, "2025-06":116, "2025-07":43, "2025-08":53, "2025-09":68, "2025-10":128, "2025-11":161, "2025-12":101, "2026-01":876, "2026-02":163, "2026-03":88, "2026-04":72, "2026-05":7, "2026-06":1},
  RI:{"2025-01":34, "2025-02":3, "2025-03":6, "2025-04":3, "2025-05":6, "2025-06":2, "2025-07":3, "2025-08":4, "2025-09":25, "2025-10":25, "2025-11":16, "2026-01":227, "2026-02":31, "2026-03":7, "2026-04":16, "2026-05":3},
  SC:{"2024-11":1, "2025-01":18, "2025-02":1, "2025-04":2, "2025-05":1, "2025-06":4, "2025-07":2, "2025-08":3, "2025-09":2, "2025-12":1, "2026-01":8, "2026-02":1, "2026-03":4, "2026-04":3, "2026-05":1},
  TN:{"2024-02":1, "2024-04":1, "2024-05":2, "2024-06":1, "2024-07":2, "2024-11":1, "2025-01":2, "2025-03":1, "2025-05":1, "2025-06":1, "2025-08":2, "2025-09":4, "2025-10":6, "2025-12":1, "2026-01":14},
  TX:{"2023-01":1, "2024-01":2, "2024-02":1, "2024-04":1, "2024-07":1, "2024-08":1, "2024-09":3, "2024-11":3, "2025-01":754, "2025-02":112, "2025-03":69, "2025-04":147, "2025-05":179, "2025-06":211, "2025-07":110, "2025-08":170, "2025-09":197, "2025-10":162, "2025-11":101, "2025-12":21, "2026-01":742, "2026-02":145, "2026-03":55, "2026-04":74, "2026-05":10},
  VA:{"2025-01":84, "2025-02":9, "2025-03":13, "2025-04":6, "2025-05":23, "2025-06":24, "2025-07":18, "2025-08":17, "2025-09":29, "2025-10":19, "2025-11":12, "2026-01":164, "2026-02":43, "2026-03":13, "2026-04":19, "2026-05":3},
  WI:{"2026-02":6},
};
const CHART_MONTHS = [{key:"2023-01",label:"Jan '23",type:"AEP"}, {key:"2023-11",label:"Nov '23",type:"SEP"}, {key:"2024-01",label:"Jan '24",type:"AEP"}, {key:"2024-02",label:"Feb '24",type:"SEP"}, {key:"2024-03",label:"Mar '24",type:"SEP"}, {key:"2024-04",label:"Apr '24",type:"SEP"}, {key:"2024-05",label:"May '24",type:"SEP"}, {key:"2024-06",label:"Jun '24",type:"SEP"}, {key:"2024-07",label:"Jul '24",type:"SEP"}, {key:"2024-08",label:"Aug '24",type:"SEP"}, {key:"2024-09",label:"Sep '24",type:"SEP"}, {key:"2024-11",label:"Nov '24",type:"SEP"}, {key:"2025-01",label:"Jan '25",type:"AEP"}, {key:"2025-02",label:"Feb '25",type:"SEP"}, {key:"2025-03",label:"Mar '25",type:"SEP"}, {key:"2025-04",label:"Apr '25",type:"SEP"}, {key:"2025-05",label:"May '25",type:"SEP"}, {key:"2025-06",label:"Jun '25",type:"SEP"}, {key:"2025-07",label:"Jul '25",type:"SEP"}, {key:"2025-08",label:"Aug '25",type:"SEP"}, {key:"2025-09",label:"Sep '25",type:"SEP"}, {key:"2025-10",label:"Oct '25",type:"SEP"}, {key:"2025-11",label:"Nov '25",type:"SEP"}, {key:"2025-12",label:"Dec '25",type:"SEP"}, {key:"2026-01",label:"Jan '26",type:"AEP"}, {key:"2026-02",label:"Feb '26",type:"SEP"}, {key:"2026-03",label:"Mar '26",type:"SEP"}, {key:"2026-04",label:"Apr '26",type:"SEP"}, {key:"2026-05",label:"May '26",type:"SEP"}, {key:"2026-06",label:"Jun '26",type:"SEP"}, {key:"2026-07",label:"Jul '26",type:"SEP"}];

const AGENCIES = [
  {full:"ALLCARE MAR AGENCY LLC",short:"AllCare Mar",m:8330,a:67,states:["NJ","PA","FL","TX","VA","NC","DE","CT","NY","AL","LA","CO","MI","AZ","CA","RI","TN","SC","GA","OH"]},
  {full:"CONCEP CARE INSURANCE AGENCY,",short:"Concep Care",m:5362,a:23,states:["FL","NJ","TX","NC","RI","PA","OH","CT","CO","VA","GA","CA","MI","TN","AL","DE","SC","AZ","WI"]},
  {full:"GW INS GROUP LLC",short:"GW Ins Group",m:1641,a:14,states:["NJ","FL","TX","PA","OH","AZ","CT","NC","VA","NY","SC","DE"]},
  {full:"SIMAROVA SENIOR SOLUTIONS LLC DBA SIMAROVA SENIOR INSURANCE SOLUTIONS",short:"Simarova Senior",m:1614,a:9,states:["TX","FL","CO","NC","RI","PA","OH","CT","NJ","MI","LA","WI","VA","AZ"]},
  {full:"KMRA GROUP, LLC",short:"KMRA Group",m:1132,a:10,states:["PA","NJ","TX","FL"]},
  {full:"MARTELL MULTI SERVICE LLC",short:"Martell Multi",m:1031,a:10,states:["NJ","PA","TX","NY"]},
  {full:"TCS & ASSOCIATES LLC",short:"TCS & Associates",m:977,a:14,states:["TX","FL","NC","NJ","LA"]},
  {full:"AMC CARE GROUP LLC,",short:"AMC Care Group",m:730,a:4,states:["TX","NC","PA","CO","CT","MI","NY","OH","SC","LA","NJ","FL","CA"]},
  {full:"TOP TIER HEALTH CONSULTANTS LLC",short:"Top Tier Health",m:356,a:6,states:["NY","NJ","DE"]},
  {full:"JPM SOLUTIONS",short:"JPM Solutions",m:193,a:4,states:["NJ","PA","TX","FL","AL","NY","DE"]},
  {full:"ORIGIN INSURANCE GROUP LLC",short:"Origin Insurance",m:5,a:1,states:["NJ"]},
  {full:"GANDHI, MANISH",short:"Gandhi, Manish",m:4,a:1,states:["NJ"]},
  {full:"NEXTGEN HEALTH AGENCY LLC",short:"NextGen Health",m:4,a:1,states:["NJ"]},
];

const AGENCY_DATA = {
  "AllCare Mar": {
    total:8253, uniqueAgents:75,
    states:["AL", "AZ", "CA", "CO", "CT", "DE", "FL", "GA", "LA", "MI", "NC", "NJ", "NY", "OH", "PA", "RI", "SC", "TN", "TX", "VA"],
    bobState:{AL:{m:89,a:3}, AZ:{m:32,a:3}, CA:{m:20,a:5}, CO:{m:46,a:6}, CT:{m:307,a:11}, DE:{m:219,a:9}, FL:{m:921,a:42}, GA:{m:8,a:6}, LA:{m:65,a:2}, MI:{m:45,a:5}, NC:{m:376,a:18}, NJ:{m:3796,a:56}, NY:{m:153,a:20}, OH:{m:54,a:3}, PA:{m:1074,a:20}, RI:{m:20,a:3}, SC:{m:13,a:4}, TN:{m:13,a:5}, TX:{m:645,a:17}, VA:{m:357,a:12}},
    aps:{AL:3, AZ:3, CA:5, CO:4, CT:8, DE:9, FL:34, GA:4, LA:2, MI:4, NC:13, NJ:50, NY:19, OH:1, PA:16, RI:3, SC:4, TN:6, TX:15, VA:10},
    monthly:{AL:{"2025-01":19,"2025-04":2,"2025-05":1,"2025-06":2,"2025-07":3,"2025-08":13,"2025-09":7,"2025-10":14,"2025-11":13,"2026-01":18,"2026-02":1,"2026-03":1,"2026-04":2}, AZ:{"2025-01":9,"2025-02":1,"2025-03":4,"2025-04":1,"2025-06":6,"2025-07":1,"2025-09":6,"2025-10":2,"2025-11":3,"2025-12":2,"2026-01":7,"2026-02":2}, CA:{"2025-01":13,"2025-02":5,"2025-07":1,"2025-08":2,"2025-10":1,"2026-01":5}, CO:{"2025-01":12,"2025-03":4,"2025-04":2,"2025-05":15,"2025-06":2,"2025-08":1,"2025-09":2,"2026-01":8,"2026-02":5}, CT:{"2025-01":26,"2025-02":2,"2025-04":2,"2025-05":2,"2025-06":1,"2025-07":1,"2025-09":1,"2025-10":1,"2025-12":1,"2026-01":98,"2026-02":26,"2026-03":8,"2026-04":2}, DE:{"2025-01":31,"2025-02":2,"2025-03":2,"2025-04":3,"2025-05":4,"2025-06":2,"2025-07":3,"2025-08":2,"2025-09":6,"2025-10":5,"2025-11":2,"2026-01":157,"2026-02":4,"2026-03":5,"2026-04":11}, FL:{"2023-11":1,"2024-01":2,"2024-05":1,"2025-01":198,"2025-02":12,"2025-03":30,"2025-04":30,"2025-05":51,"2025-06":82,"2025-07":82,"2025-08":106,"2025-09":78,"2025-10":59,"2025-11":63,"2025-12":30,"2026-01":182,"2026-02":29,"2026-03":13,"2026-04":11,"2026-05":6}, GA:{"2025-01":1,"2025-02":1,"2025-09":1,"2026-01":1,"2026-02":2}, LA:{"2025-11":7,"2026-01":49,"2026-02":10,"2026-03":8}, MI:{"2025-01":2,"2025-02":4,"2025-03":1,"2025-04":6,"2025-05":4,"2025-06":4,"2025-07":1,"2025-08":1,"2025-09":6,"2025-10":3,"2025-11":1,"2025-12":1,"2026-01":12,"2026-02":3,"2026-04":1}, NC:{"2024-01":1,"2024-09":1,"2025-01":206,"2025-02":9,"2025-03":12,"2025-04":28,"2025-05":10,"2025-06":10,"2025-07":6,"2025-08":4,"2025-09":7,"2025-10":6,"2025-11":10,"2025-12":2,"2026-01":43,"2026-02":6,"2026-03":2,"2026-04":1,"2026-05":4}, NJ:{"2023-01":4,"2023-11":1,"2024-01":4,"2024-06":2,"2024-08":1,"2025-01":1849,"2025-02":84,"2025-03":115,"2025-04":138,"2025-05":122,"2025-06":130,"2025-07":110,"2025-08":109,"2025-09":97,"2025-10":75,"2025-11":73,"2025-12":17,"2026-01":482,"2026-02":124,"2026-03":63,"2026-04":79,"2026-05":47,"2026-06":1}, NY:{"2024-01":1,"2024-07":1,"2025-01":55,"2025-02":9,"2025-03":9,"2025-04":3,"2025-05":5,"2025-06":6,"2025-07":5,"2025-08":13,"2025-09":3,"2025-10":7,"2025-11":5,"2025-12":2,"2026-01":30,"2026-02":6,"2026-04":2}, OH:{"2026-02":1}, PA:{"2024-09":1,"2025-01":338,"2025-02":33,"2025-03":62,"2025-04":77,"2025-05":68,"2025-06":53,"2025-07":23,"2025-08":24,"2025-09":23,"2025-10":41,"2025-11":31,"2025-12":4,"2026-01":279,"2026-02":31,"2026-03":24,"2026-04":13,"2026-05":2,"2026-06":1}, RI:{"2025-01":11,"2025-02":2,"2025-05":1,"2025-08":2,"2026-01":1}, SC:{"2025-01":4,"2025-04":1,"2025-06":1,"2025-08":1,"2025-09":1,"2026-01":4}, TN:{"2024-05":2,"2025-03":1,"2025-06":1,"2025-09":4,"2025-10":1,"2025-12":1,"2026-01":6}, TX:{"2023-01":1,"2025-01":213,"2025-02":34,"2025-03":20,"2025-04":37,"2025-05":27,"2025-06":19,"2025-07":22,"2025-08":22,"2025-09":26,"2025-10":16,"2025-11":20,"2025-12":3,"2026-01":143,"2026-02":23,"2026-03":7,"2026-04":12,"2026-05":1}, VA:{"2025-01":73,"2025-02":8,"2025-03":11,"2025-04":4,"2025-05":22,"2025-06":21,"2025-07":15,"2025-08":13,"2025-09":23,"2025-10":17,"2025-11":10,"2026-01":123,"2026-02":42,"2026-03":11,"2026-04":18,"2026-05":3}},
    plans:{AL:[{"p":"Dual Complete AL-S1","m":87}, {"p":"Dual Complete AL-V002","m":7}, {"p":"AARP MA UHC AL-6","m":1}, {"p":"Dual Complete AL-D001","m":1}], AZ:[{"p":"Dual Complete AZ-S001","m":21}, {"p":"AARP MA Extras AZ-5","m":6}, {"p":"UHC Complete Care AZ-1P","m":6}, {"p":"AARP MA Extras AZ-4","m":4}, {"p":"AARP Medicare Advantage CareFlex from UH","m":1}, {"p":"AARP MA Essentials AZ-2","m":1}, {"p":"AARP MA UHC AZ-0010","m":1}, {"p":"AARP MA UHC AZ-002P","m":1}], CA:[{"p":"AARP MA UHC CA-0005","m":4}, {"p":"AARP MA UHC CA-0010","m":4}, {"p":"AARP MA UHC CA-006P","m":4}, {"p":"UHC Complete Care CA-18P","m":3}, {"p":"AARP MA UHC CA-004P","m":2}, {"p":"AARP MA UHC CA-023P","m":2}, {"p":"AARP Medicare Advantage Giveback from UH","m":1}, {"p":"AARP MA UHC CA-0002","m":1}], CO:[{"p":"Dual Complete CO-S4","m":35}, {"p":"Dual Complete CO-S002","m":8}, {"p":"AARP MA Extras CO-5","m":3}, {"p":"Dual Complete CO-V001","m":2}, {"p":"AARP MA Extras CO-20","m":1}, {"p":"AARP Medicare Advantage Patriot No Rx CO","m":1}, {"p":"AARP MA UHC CO-0013","m":1}], CT:[{"p":"Dual Complete CT-S2","m":129}, {"p":"Dual Complete CT-Q001","m":22}, {"p":"Dual Complete CT-S001","m":16}, {"p":"UHC Medicare Advantage CT-0002","m":3}, {"p":"UHC Medicare Advantage Patriot No Rx CT-","m":1}], DE:[{"p":"UHC Complete Care Support DE-5A","m":193}, {"p":"AARP MA Extras DE-6","m":29}, {"p":"UHC Complete Care DE-4","m":15}, {"p":"AARP MA Essentials DE-3","m":1}, {"p":"AARP MA UHC DE-0002","m":1}], FL:[{"p":"Dual Complete FL-Y5","m":414}, {"p":"Dual Complete FL-Y4","m":262}, {"p":"UHC Preferred Dual Complete FL-Y2","m":180}, {"p":"Dual Complete FL-D002","m":39}, {"p":"UHC Preferred Dual Complete FL-Y3","m":36}, {"p":"UHC Complete Care FL-14","m":19}, {"p":"Dual Complete FL-D003","m":15}, {"p":"UHC Preferred Dual Complete FL-D001","m":11}], GA:[{"p":"AARP MA UHC GA-5","m":3}, {"p":"UHC Complete Care Support GS-1A","m":1}, {"p":"Dual Complete GA-D2","m":1}, {"p":"Dual Complete GA-S3","m":1}], LA:[{"p":"Peoples Health Dual Complete LA-S5","m":62}, {"p":"Peoples Health Secure Complete","m":11}, {"p":"Peoples Health Choices 65","m":1}], MI:[{"p":"Dual Complete MI-Y1","m":36}, {"p":"Dual Complete MI-S3","m":7}, {"p":"UHC Complete Care Support MI-3","m":2}, {"p":"Dual Complete MI-S002","m":2}, {"p":"AARP MA UHC MI-0001","m":1}, {"p":"AARP MA UHC MI-0002","m":1}, {"p":"Dual Complete MI-S001","m":1}], NC:[{"p":"Dual Complete NC-S3","m":221}, {"p":"AARP MA UHC NC-0015","m":47}, {"p":"Dual Complete NC-D001","m":23}, {"p":"AARP MA UHC NC-24","m":17}, {"p":"AARP MA UHC NC-0021","m":14}, {"p":"AARP MA UHC NC-26","m":8}, {"p":"Dual Complete NC-V001","m":8}, {"p":"Dual Complete NC-S001","m":7}], NJ:[{"p":"AARP MA UHC NJ-0005","m":1793}, {"p":"Dual Complete NJ-Y001","m":1082}, {"p":"AARP MA Extras NJ-7","m":576}, {"p":"AARP MA UHC NJ-6","m":119}, {"p":"AARP MA Essentials NJ-1","m":76}, {"p":"AARP MA UHC NJ-0004","m":72}, {"p":"AARP MA UHC NJ-0002","m":3}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":2}], NY:[{"p":"AARP MA UHC NY-0005","m":63}, {"p":"Dual Complete NY-S002","m":48}, {"p":"AARP Medicare Advantage Patriot No Rx NY","m":19}, {"p":"AARP MA UHC NY-29","m":9}, {"p":"AARP MA UHC NY-0012","m":8}, {"p":"Dual Complete NY-S001","m":5}, {"p":"AARP MA UHC NY-34","m":4}, {"p":"AARP MA UHC NY-0006","m":2}], OH:[{"p":"Dual Complete OH-S3","m":1}], PA:[{"p":"Dual Complete PA-S3","m":934}, {"p":"Dual Complete PA-S002","m":59}, {"p":"AARP MA UHC PA-0007","m":20}, {"p":"UHC Complete Care PA-17","m":20}, {"p":"AARP MA Extras PA-18","m":18}, {"p":"AARP MA UHC PA-0002","m":16}, {"p":"AARP MA UHC PA-0001","m":15}, {"p":"AARP MA UHC PA-0011","m":13}], RI:[{"p":"AARP MA UHC RI-0003","m":12}, {"p":"UHC Complete Care RI-4","m":5}], SC:[{"p":"Dual Complete SC-S001","m":4}, {"p":"AARP MA UHC SC-0006","m":3}, {"p":"UHC Complete Care Support SC-7","m":2}, {"p":"UHC Complete Care SC-1","m":1}, {"p":"Dual Complete SC-S2","m":1}, {"p":"Dual Complete SC-V001","m":1}], TN:[{"p":"AARP Medicare Advantage Giveback from UH","m":5}, {"p":"Dual Complete TN-Y2","m":5}, {"p":"AARP MA UHC TN-0003","m":2}, {"p":"AARP MA UHC TN-0006","m":2}, {"p":"AARP MA UHC TC-0003","m":1}, {"p":"Dual Complete TN-S001","m":1}], TX:[{"p":"Dual Complete TX-S003","m":317}, {"p":"AARP MA UHC TX-46","m":35}, {"p":"AARP MA UHC TX-001P","m":26}, {"p":"UHC Complete Care TX-16","m":26}, {"p":"Dual Complete TX-D002","m":22}, {"p":"AARP MA Essentials TX-12","m":21}, {"p":"Dual Complete TX-Q3","m":19}, {"p":"AARP Medicare Advantage Patriot No Rx TX","m":17}], VA:[{"p":"Dual Complete VA-Y002","m":236}, {"p":"Dual Complete VA-Y001","m":61}, {"p":"AARP MA UHC VA-0004","m":17}, {"p":"Dual Complete VA-V001","m":15}, {"p":"Dual Complete VA-Q001","m":14}, {"p":"AARP MA UHC VA-0008","m":13}, {"p":"AARP MA UHC VA-0011","m":13}, {"p":"AARP MA UHC VA-0012","m":11}]},
    agents:[{n:"Fernandez, Jonathan",m:722,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:10,NJ:509,PA:203},agency:"AllCare Mar"}, {n:"Ayala Negron, Adriana",m:659,s:"PA",ss:["CA","CT","DE","FL","NC","NJ","NY","PA","TX"],bs:{CA:1,CT:52,DE:21,FL:14,NC:3,NJ:275,NY:4,PA:278,TX:11},agency:"AllCare Mar"}, {n:"Santiago, Maria",m:629,s:"NJ",ss:["AL","CA","CT","FL","GA","LA","NJ","NY","PA","RI","TX"],bs:{AL:75,CA:1,CT:1,FL:61,GA:3,LA:61,NJ:387,NY:19,PA:4,RI:10,TX:7},agency:"AllCare Mar"}, {n:"Ortega, Carlos",m:583,s:"NC",ss:["CA","FL","LA","NC","NJ","NY","OH","PA","SC","TN","TX"],bs:{CA:1,FL:8,LA:9,NC:476,NJ:5,NY:2,OH:11,PA:35,SC:14,TN:3,TX:19},agency:"AllCare Mar"}, {n:"Martin, Alvorine",m:522,s:"NJ",ss:["NC","NJ","NY","PA","SC","TX"],bs:{NC:2,NJ:263,NY:11,PA:2,SC:1,TX:243},agency:"AllCare Mar"}, {n:"Monsalve, Maria",m:506,s:"NJ",ss:["DE","FL","NJ","NY","PA"],bs:{DE:5,FL:3,NJ:494,NY:3,PA:1},agency:"AllCare Mar"}, {n:"Quinones Medina, Christian",m:502,s:"TX",ss:["AZ","CO","CT","FL","GA","NC","NJ","PA","SC","TX","VA"],bs:{AZ:12,CO:8,CT:58,FL:34,GA:1,NC:24,NJ:98,PA:108,SC:3,TX:154,VA:2},agency:"AllCare Mar"}, {n:"Nexuscare Innovations Dba Nexuscare Insurance Agency",m:374,s:"NJ",ss:["AZ","CA","CO","CT","FL","MI","NC","NJ","NY","PA","RI","SC","TN","TX","VA"],bs:{AZ:25,CA:11,CO:16,CT:5,FL:35,MI:6,NC:3,NJ:96,NY:25,PA:49,RI:1,SC:4,TN:3,TX:84,VA:11},agency:"AllCare Mar"}, {n:"Nunez, Alicia",m:334,s:"VA",ss:["NJ","NY","VA"],bs:{NJ:12,NY:20,VA:302},agency:"AllCare Mar"}, {n:"Rodriguez-martinez, Marcos",m:302,s:"NJ",ss:["CA","FL","NC","NJ","NY","OH","RI"],bs:{CA:13,FL:1,NC:1,NJ:274,NY:6,OH:1,RI:6},agency:"AllCare Mar"}, {n:"Munoz, Francia",m:277,s:"NJ",ss:["DE","FL","NC","NJ"],bs:{DE:1,FL:1,NC:1,NJ:274},agency:"AllCare Mar"}, {n:"Fernandez Abreu, Mercedes",m:270,s:"FL",ss:["FL","NJ"],bs:{FL:219,NJ:51},agency:"AllCare Mar"}, {n:"Christopher, Ana",m:265,s:"TX",ss:["CA","CO","CT","FL","GA","NJ","PA","TX"],bs:{CA:2,CO:35,CT:59,FL:8,GA:1,NJ:8,PA:67,TX:85},agency:"AllCare Mar"}, {n:"Sanchez Vazquez, Carlos",m:256,s:"PA",ss:["FL","MI","NC","NJ","PA","TX","VA"],bs:{FL:1,MI:36,NC:9,NJ:43,PA:144,TX:18,VA:5},agency:"AllCare Mar"}, {n:"Galarza, Priscilla",m:236,s:"FL",ss:["CT","FL","NJ","NY"],bs:{CT:24,FL:191,NJ:14,NY:7},agency:"AllCare Mar"}, {n:"Jimenez, Oliver",m:220,s:"NJ",ss:["CT","DE","FL","NC","NJ","NY","PA","TN"],bs:{CT:1,DE:13,FL:4,NC:42,NJ:134,NY:2,PA:20,TN:4},agency:"AllCare Mar"}, {n:"Vega, Julian",m:188,s:"NJ",ss:["AL","FL","NJ","NY","TX"],bs:{AL:10,FL:14,NJ:138,NY:25,TX:1},agency:"AllCare Mar"}, {n:"Read Jacobo, Mariela",m:180,s:"FL",ss:["FL","NJ"],bs:{FL:169,NJ:11},agency:"AllCare Mar"}, {n:"Peguero Ruiz, Paola",m:169,s:"PA",ss:["DE","FL","NJ","PA","TX"],bs:{DE:34,FL:40,NJ:6,PA:81,TX:8},agency:"AllCare Mar"}, {n:"Gonzalez Rodriguez, Jason",m:146,s:"PA",ss:["CO","FL","PA","TX"],bs:{CO:18,FL:7,PA:101,TX:20},agency:"AllCare Mar"}, {n:"Perez Ferreira, Carlos",m:146,s:"NJ",ss:["FL","NJ","NY","PA","TX"],bs:{FL:2,NJ:113,NY:27,PA:3,TX:1},agency:"AllCare Mar"}, {n:"Gil, Ramon",m:124,s:"DE",ss:["DE","NJ","NY"],bs:{DE:102,NJ:15,NY:7},agency:"AllCare Mar"}, {n:"Diaz Garcia, Jose",m:113,s:"NJ",ss:["AZ","CO","FL","MI","NC","NJ","TN","TX"],bs:{AZ:7,CO:9,FL:14,MI:6,NC:7,NJ:55,TN:4,TX:11},agency:"AllCare Mar"}, {n:"Giunto, Glorivette",m:109,s:"NJ",ss:["FL","NJ","NY"],bs:{FL:1,NJ:104,NY:4},agency:"AllCare Mar"}, {n:"Colon Perez, Yaisha",m:103,s:"FL",ss:["FL","NJ","VA"],bs:{FL:51,NJ:51,VA:1},agency:"AllCare Mar"}, {n:"Liriano, Felix",m:93,s:"VA",ss:["NJ","VA"],bs:{NJ:3,VA:90},agency:"AllCare Mar"}, {n:"Acosta, Nancy",m:89,s:"NJ",ss:["DE","FL","NJ"],bs:{DE:32,FL:22,NJ:35},agency:"AllCare Mar"}, {n:"Rodriguez Rosich, Carlos",m:87,s:"PA",ss:["FL","PA","TX","VA"],bs:{FL:1,PA:80,TX:5,VA:1},agency:"AllCare Mar"}, {n:"National Contracting Center Inc",m:47,s:"NJ",ss:["NJ"],bs:{NJ:47},agency:"AllCare Mar"}, {n:"Hyman, Ulysses",m:41,s:"DE",ss:["DE","NJ"],bs:{DE:28,NJ:13},agency:"AllCare Mar"}, {n:"Allcare Mar Agency Llc",m:40,s:"NJ",ss:["FL","NC","NJ"],bs:{FL:1,NC:1,NJ:38},agency:"AllCare Mar"}, {n:"Soriano, Elias",m:36,s:"NJ",ss:["NJ"],bs:{NJ:36},agency:"AllCare Mar"}, {n:"Rosario, Maria",m:31,s:"FL",ss:["FL"],bs:{FL:31},agency:"AllCare Mar"}, {n:"Faulcon, Cadorsil",m:24,s:"NJ",ss:["NJ","PA"],bs:{NJ:23,PA:1},agency:"AllCare Mar"}, {n:"Rodriguez, Luis",m:22,s:"AL",ss:["AL","NJ","TN"],bs:{AL:16,NJ:4,TN:2},agency:"AllCare Mar"}, {n:"Beltran, Mindi",m:17,s:"TX",ss:["TX"],bs:{TX:17},agency:"AllCare Mar"}, {n:"Puente, Sandra",m:17,s:"NJ",ss:["NJ"],bs:{NJ:17},agency:"AllCare Mar"}, {n:"Arratia Araneda, Nicole",m:14,s:"FL",ss:["FL","NJ"],bs:{FL:10,NJ:4},agency:"AllCare Mar"}, {n:"Gandhi, Manish",m:12,s:"NJ",ss:["NJ"],bs:{NJ:12},agency:"AllCare Mar"}, {n:"Cruz, Lissette",m:10,s:"NJ",ss:["NJ","NY"],bs:{NJ:8,NY:2},agency:"AllCare Mar"}, {n:"Veitia Mendez, Idalmis",m:7,s:"FL",ss:["FL"],bs:{FL:7},agency:"AllCare Mar"}, {n:"Gray, Tayler",m:6,s:"NJ",ss:["NJ"],bs:{NJ:6},agency:"AllCare Mar"}, {n:"Rodriguez Contreras, Sixto",m:5,s:"NJ",ss:["NJ"],bs:{NJ:5},agency:"AllCare Mar"}, {n:"Contreras, Natalie",m:4,s:"NJ",ss:["CT","NJ","NY"],bs:{CT:1,NJ:2,NY:1},agency:"AllCare Mar"}, {n:"Pujols De Gonzalez, Luz",m:3,s:"NJ",ss:["NJ"],bs:{NJ:3},agency:"AllCare Mar"}, {n:"Walker, Jamilla",m:3,s:"NJ",ss:["NJ"],bs:{NJ:3},agency:"AllCare Mar"}, {n:"Marciano, Alysia",m:2,s:"FL",ss:["FL","NJ"],bs:{FL:1,NJ:1},agency:"AllCare Mar"}, {n:"Elmenayer, Wafaa",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"AllCare Mar"}],
  },
  "Concep Care": {
    total:4758, uniqueAgents:23,
    states:["AL", "AZ", "CA", "CO", "CT", "DE", "FL", "GA", "MI", "NC", "NJ", "OH", "PA", "RI", "SC", "TN", "TX", "VA", "WA", "WI"],
    bobState:{AL:{m:19,a:2}, AZ:{m:11,a:3}, CA:{m:23,a:2}, CO:{m:139,a:11}, CT:{m:139,a:5}, DE:{m:19,a:2}, FL:{m:1591,a:18}, GA:{m:44,a:4}, MI:{m:25,a:3}, NC:{m:433,a:7}, NJ:{m:863,a:19}, OH:{m:79,a:5}, PA:{m:231,a:13}, RI:{m:285,a:4}, SC:{m:12,a:2}, TN:{m:22,a:4}, TX:{m:771,a:15}, VA:{m:48,a:6}, WA:{m:1,a:1}, WI:{m:3,a:1}},
    aps:{AL:2, AZ:3, CA:2, CO:9, CT:5, DE:2, FL:21, GA:3, MI:3, NC:8, NJ:17, OH:6, PA:13, RI:4, SC:2, TN:4, TX:14, VA:6, WI:1},
    monthly:{AL:{"2025-01":5,"2025-03":1,"2025-06":1,"2025-09":1,"2025-10":7,"2026-01":2,"2026-02":5}, AZ:{"2025-01":2,"2025-04":3,"2025-07":3,"2025-08":2,"2025-10":1,"2026-01":1}, CA:{"2025-01":14,"2025-05":2,"2025-06":2,"2025-07":1,"2025-08":1,"2025-09":1,"2026-02":2,"2026-03":1,"2026-04":1}, CO:{"2024-02":1,"2025-01":12,"2025-04":1,"2025-05":2,"2025-06":4,"2025-07":1,"2025-08":2,"2025-09":9,"2025-10":1,"2025-11":8,"2025-12":1,"2026-01":74,"2026-02":15,"2026-03":6,"2026-04":5,"2026-05":1}, CT:{"2025-01":6,"2025-05":2,"2025-06":4,"2025-07":1,"2025-08":15,"2025-09":1,"2025-11":1,"2025-12":4,"2026-01":103,"2026-02":5,"2026-03":6,"2026-04":2,"2026-05":1}, DE:{"2025-02":2,"2025-03":1,"2025-05":1,"2025-07":1,"2025-08":1,"2026-01":14,"2026-06":1}, FL:{"2024-03":1,"2024-09":1,"2025-01":547,"2025-02":43,"2025-03":77,"2025-04":68,"2025-05":95,"2025-06":110,"2025-07":56,"2025-08":44,"2025-09":54,"2025-10":78,"2025-11":32,"2025-12":9,"2026-01":464,"2026-02":52,"2026-03":23,"2026-04":20,"2026-05":7}, GA:{"2025-01":7,"2025-03":1,"2025-04":2,"2025-05":2,"2025-06":9,"2025-07":6,"2025-08":8,"2025-09":4,"2025-10":3,"2026-01":8,"2026-04":3}, MI:{"2025-01":1,"2025-03":1,"2025-05":3,"2025-06":1,"2025-07":1,"2026-01":1,"2026-04":12,"2026-05":4}, NC:{"2024-08":1,"2025-01":164,"2025-02":6,"2025-03":19,"2025-04":37,"2025-05":25,"2025-06":26,"2025-07":14,"2025-08":11,"2025-09":10,"2025-10":8,"2025-11":7,"2025-12":3,"2026-01":113,"2026-02":14,"2026-03":19,"2026-04":6}, NJ:{"2025-01":592,"2025-02":21,"2025-03":22,"2025-04":34,"2025-05":26,"2025-06":24,"2025-07":24,"2025-08":33,"2025-09":28,"2025-10":17,"2025-11":11,"2025-12":1,"2026-01":61,"2026-02":7,"2026-03":6,"2026-04":21,"2026-05":8}, OH:{"2025-01":10,"2025-02":1,"2025-06":3,"2025-08":3,"2025-09":3,"2025-10":1,"2025-11":10,"2025-12":4,"2026-01":141,"2026-02":18,"2026-03":5,"2026-04":4}, PA:{"2024-07":1,"2025-01":42,"2025-02":7,"2025-03":16,"2025-04":25,"2025-05":15,"2025-06":11,"2025-07":5,"2025-08":3,"2025-09":6,"2025-10":6,"2025-11":8,"2025-12":1,"2026-01":80,"2026-02":2,"2026-03":6,"2026-04":10,"2026-05":1}, RI:{"2025-01":22,"2025-02":1,"2025-03":6,"2025-04":3,"2025-05":5,"2025-06":2,"2025-07":3,"2025-08":2,"2025-09":24,"2025-10":25,"2025-11":15,"2026-01":160,"2026-02":19,"2026-03":2,"2026-04":5,"2026-05":1}, SC:{"2025-01":9,"2025-02":1,"2025-04":1,"2025-06":2,"2025-07":1,"2025-09":1,"2026-01":1,"2026-02":1,"2026-04":2}, TN:{"2024-02":1,"2024-04":1,"2024-06":1,"2024-07":2,"2024-11":1,"2025-01":2,"2025-05":1,"2025-08":2,"2025-10":5,"2026-01":8}, TX:{"2024-04":1,"2024-11":1,"2025-01":355,"2025-02":57,"2025-03":27,"2025-04":39,"2025-05":44,"2025-06":67,"2025-07":36,"2025-08":44,"2025-09":42,"2025-10":27,"2025-11":16,"2025-12":3,"2026-01":70,"2026-02":13,"2026-03":2,"2026-04":9,"2026-05":2}, VA:{"2025-01":6,"2025-02":1,"2025-03":2,"2025-06":1,"2025-07":1,"2025-08":2,"2025-09":2,"2025-10":2,"2026-01":38,"2026-03":2,"2026-04":1}, WI:{"2026-02":3}},
    plans:{AL:[{"p":"Dual Complete AL-S1","m":20}, {"p":"Dual Complete AL-D001","m":2}], AZ:[{"p":"Dual Complete AZ-S001","m":11}, {"p":"AARP MA UHC AZ-002P","m":1}], CA:[{"p":"AARP MA UHC CA-004P","m":18}, {"p":"AARP MA UHC CA-021P","m":3}, {"p":"AARP MA UHC CA-0015","m":1}, {"p":"AARP MA UHC CA-022P","m":1}, {"p":"AARP MA UHC CA-37","m":1}, {"p":"AARP MA UHC CA-43","m":1}], CO:[{"p":"Dual Complete CO-S4","m":132}, {"p":"Dual Complete CO-S002","m":8}, {"p":"AARP MA Extras CO-20","m":2}, {"p":"Dual Complete CO-S001","m":1}], CT:[{"p":"Dual Complete CT-S2","m":135}, {"p":"Dual Complete CT-Q001","m":11}, {"p":"Dual Complete CT-S001","m":5}], DE:[{"p":"UHC Complete Care Support DE-5A","m":17}, {"p":"AARP MA Essentials DE-3","m":2}, {"p":"AARP MA Extras DE-6","m":1}, {"p":"UHC Complete Care DE-4","m":1}], FL:[{"p":"Dual Complete FL-Y5","m":1309}, {"p":"Dual Complete FL-Y4","m":232}, {"p":"Dual Complete FL-D002","m":52}, {"p":"UHC Preferred Dual Complete FL-Y2","m":48}, {"p":"UHC Preferred Medicare Advantage FL-0002","m":27}, {"p":"Dual Complete FL-Y001","m":16}, {"p":"UHC MedicareMax Dual Complete FL-Y6","m":13}, {"p":"Dual Complete FL-D006","m":12}], GA:[{"p":"Dual Complete GA-S3","m":23}, {"p":"Dual Complete GA-D2","m":14}, {"p":"Dual Complete GA-S2","m":8}, {"p":"Dual Complete GA-S1","m":6}, {"p":"UHC Complete Care GA-3","m":1}, {"p":"UHC Complete Care Support GA-9","m":1}], MI:[{"p":"Dual Complete MI-S3","m":18}, {"p":"UHC Complete Care Support MI-3","m":2}, {"p":"Dual Complete MI-Y1","m":2}, {"p":"AARP MA UHC MI-0001","m":1}, {"p":"AARP MA UHC MI-0002","m":1}], NC:[{"p":"Dual Complete NC-S3","m":417}, {"p":"Dual Complete NC-D001","m":26}, {"p":"AARP MA UHC NC-0015","m":9}, {"p":"Dual Complete NC-S001","m":8}, {"p":"UHC Complete Care NC-28","m":7}, {"p":"AARP MA UHC NC-0021","m":5}, {"p":"AARP MA UHC NC-26","m":3}, {"p":"AARP MA UHC NC-0001","m":2}], NJ:[{"p":"AARP MA UHC NJ-0005","m":639}, {"p":"Dual Complete NJ-Y001","m":220}, {"p":"AARP MA Extras NJ-7","m":37}, {"p":"AARP MA Essentials NJ-1","m":14}, {"p":"AARP MA UHC NJ-0004","m":12}, {"p":"AARP MA UHC NJ-6","m":11}, {"p":"AARP MA UHC NJ-0002","m":3}], OH:[{"p":"Dual Complete OH-S3","m":106}, {"p":"Dual Complete OH-S2","m":80}, {"p":"Dual Complete OH-D001","m":11}, {"p":"UHC Complete Care OH-18","m":4}, {"p":"AARP MA UHC OH-18","m":2}], PA:[{"p":"Dual Complete PA-S3","m":213}, {"p":"Dual Complete PA-S002","m":17}, {"p":"AARP MA UHC PA-0007","m":7}, {"p":"AARP MA Extras PA-18","m":2}, {"p":"AARP MA UHC PA-0001","m":1}, {"p":"AARP MA UHC PA-0002","m":1}, {"p":"AARP MA UHC PA-0009","m":1}, {"p":"AARP MA UHC PA-0011","m":1}], RI:[{"p":"Dual Complete RI-S3","m":290}, {"p":"Dual Complete RI-S001","m":2}, {"p":"AARP Medicare Advantage CareFlex from UH","m":1}, {"p":"AARP MA UHC RI-0002","m":1}, {"p":"Dual Complete RI-V001","m":1}], SC:[{"p":"AARP MA UHC SC-0004","m":9}, {"p":"AARP MA UHC SC-0006","m":2}, {"p":"UHC Complete Care SC-1","m":2}, {"p":"Dual Complete SC-S001","m":2}, {"p":"Dual Complete SC-S2","m":2}, {"p":"UHC Complete Care Support SC-7","m":1}, {"p":"Dual Complete SC-V001","m":1}], TN:[{"p":"Dual Complete TN-Y2","m":15}, {"p":"Dual Complete TN-Y001","m":4}, {"p":"Dual Complete TN-S001","m":2}, {"p":"AARP MA UHC TC-0003","m":1}, {"p":"AARP MA UHC TN-0006","m":1}, {"p":"UHC Complete Care Support TC-6","m":1}], TX:[{"p":"Dual Complete TX-S003","m":527}, {"p":"AARP MA UHC TX-0043","m":60}, {"p":"AARP MA UHC TX-001P","m":35}, {"p":"Dual Complete TX-Q3","m":20}, {"p":"Dual Complete TX-D003","m":19}, {"p":"Dual Complete TX-Y1","m":17}, {"p":"Dual Complete TX-D007","m":16}, {"p":"AARP MA UHC TX-0042","m":15}], VA:[{"p":"Dual Complete VA-Y002","m":37}, {"p":"Dual Complete VA-Y001","m":8}, {"p":"Dual Complete VA-Q001","m":3}, {"p":"AARP MA UHC VA-0006","m":2}, {"p":"AARP MA UHC VA-0014","m":2}, {"p":"Dual Complete VA-V001","m":2}, {"p":"AARP MA UHC TC-0003","m":1}, {"p":"AARP MA UHC VA-0010","m":1}], WI:[{"p":"Dual Complete WI-D3","m":3}]},
    agents:[{n:"Viera, Jehonissi",m:745,s:"NJ",ss:["CO","FL","NC","NJ","PA","SC","TN","TX"],bs:{CO:7,FL:223,NC:119,NJ:266,PA:58,SC:11,TN:3,TX:58},agency:"Concep Care"}, {n:"Concepcion, Henry",m:740,s:"NJ",ss:["AL","CO","CT","FL","GA","MI","NJ","OH","PA","RI","TN","TX","VA","WI"],bs:{AL:20,CO:45,CT:18,FL:163,GA:15,MI:16,NJ:228,OH:65,PA:5,RI:139,TN:3,TX:5,VA:15,WI:3},agency:"Concep Care"}, {n:"Pirez Guzman, Christopher",m:524,s:"FL",ss:["CA","FL","NJ","PA","TX"],bs:{CA:12,FL:312,NJ:71,PA:1,TX:128},agency:"Concep Care"}, {n:"Vega Figueroa, Jessica",m:518,s:"NJ",ss:["CO","CT","DE","FL","NC","NJ","PA","RI","TX"],bs:{CO:4,CT:82,DE:5,FL:71,NC:45,NJ:121,PA:107,RI:30,TX:53},agency:"Concep Care"}, {n:"Rivera De Montes, Desiree",m:511,s:"NC",ss:["AL","AZ","CO","CT","DE","FL","GA","MI","NC","NJ","NY","OH","PA","PR","SC","TN","TX","VA"],bs:{AL:2,AZ:6,CO:41,CT:7,DE:16,FL:21,GA:37,MI:5,NC:147,NJ:78,NY:2,OH:33,PA:29,PR:1,SC:6,TN:17,TX:44,VA:19},agency:"Concep Care"}, {n:"Moralez, Tatiana",m:425,s:"NJ",ss:["CA","CO","CT","FL","GA","NC","NJ","PA","TX","VA"],bs:{CA:15,CO:8,CT:40,FL:46,GA:1,NC:131,NJ:144,PA:6,TX:33,VA:1},agency:"Concep Care"}, {n:"Pagan, Raul",m:394,s:"FL",ss:["CO","CT","FL","NJ","PA","RI","TX"],bs:{CO:2,CT:7,FL:274,NJ:11,PA:16,RI:8,TX:76},agency:"Concep Care"}, {n:"Calderon Monserrate, Lizmarie",m:376,s:"FL",ss:["CO","FL","NJ","PA","TX","VA"],bs:{CO:28,FL:253,NJ:3,PA:2,TX:67,VA:23},agency:"Concep Care"}, {n:"Isaac Malave, Carlos",m:245,s:"FL",ss:["CO","FL","OH","PA"],bs:{CO:1,FL:205,OH:37,PA:2},agency:"Concep Care"}, {n:"Garcia, Jesus",m:200,s:"NJ",ss:["FL","NJ","TX","VA"],bs:{FL:1,NJ:108,TX:90,VA:1},agency:"Concep Care"}, {n:"Perez Morales, Dayanisse",m:168,s:"FL",ss:["AZ","FL","NJ","TX"],bs:{AZ:4,FL:85,NJ:5,TX:74},agency:"Concep Care"}, {n:"Concep Care Insurance Agency,",m:151,s:"RI",ss:["CO","FL","NJ","OH","RI"],bs:{CO:9,FL:6,NJ:1,OH:16,RI:119},agency:"Concep Care"}, {n:"Aljijakly, Muhammed",m:104,s:"FL",ss:["FL","NC","PA"],bs:{FL:67,NC:24,PA:13},agency:"Concep Care"}, {n:"Torres Ferrer, Aida",m:96,s:"OH",ss:["FL","NJ","OH","PA"],bs:{FL:35,NJ:3,OH:55,PA:3},agency:"Concep Care"}, {n:"Cruz Rodriguez, Guillermo",m:47,s:"FL",ss:["FL","NC","NJ","PA","TX"],bs:{FL:22,NC:2,NJ:15,PA:2,TX:6},agency:"Concep Care"}, {n:"The Rivera Montes Group Llc,",m:39,s:"NC",ss:["AZ","FL","MI","NC","NJ","PA","TN"],bs:{AZ:2,FL:1,MI:3,NC:20,NJ:4,PA:7,TN:2},agency:"Concep Care"}, {n:"Bautista, Yanice",m:8,s:"NJ",ss:["NJ","RI"],bs:{NJ:7,RI:1},agency:"Concep Care"}, {n:"Young, Kelley",m:5,s:"FL",ss:["FL"],bs:{FL:5},agency:"Concep Care"}, {n:"Lopez Rivera, Jessica",m:2,s:"FL",ss:["FL"],bs:{FL:2},agency:"Concep Care"}, {n:"Bautista Mota, Carlos",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"Concep Care"}, {n:"Rodriguez, Sandra",m:1,s:"TX",ss:["TX"],bs:{TX:1},agency:"Concep Care"}],
  },
  "GW Ins Group": {
    total:1861, uniqueAgents:14,
    states:["AZ", "CT", "DE", "FL", "NC", "NJ", "NY", "OH", "PA", "PR", "RI", "SC", "TX", "VA"],
    bobState:{AZ:{m:84,a:3}, CT:{m:100,a:3}, DE:{m:10,a:2}, FL:{m:544,a:10}, NC:{m:33,a:3}, NJ:{m:672,a:10}, NY:{m:25,a:5}, OH:{m:108,a:5}, PA:{m:107,a:6}, PR:{m:2,a:1}, RI:{m:2,a:1}, SC:{m:12,a:1}, TX:{m:142,a:8}, VA:{m:20,a:2}},
    aps:{AZ:3, CT:3, DE:2, FL:9, NC:2, NJ:10, NY:4, OH:4, PA:6, SC:1, TX:6, VA:3},
    monthly:{AZ:{"2024-01":1,"2025-01":20,"2025-02":6,"2025-03":7,"2025-04":3,"2025-06":1,"2025-07":7,"2025-08":5,"2025-09":6,"2025-10":2,"2025-11":5,"2025-12":3,"2026-01":17,"2026-02":4,"2026-03":2,"2026-04":1,"2026-06":1}, CT:{"2025-01":4,"2025-06":1,"2025-07":1,"2025-08":2,"2025-09":4,"2025-10":8,"2025-11":5,"2025-12":3,"2026-01":9,"2026-02":23,"2026-03":1,"2026-04":2,"2026-05":1,"2026-07":1}, DE:{"2025-01":1,"2025-07":1,"2025-11":2,"2026-01":4,"2026-03":1}, FL:{"2025-01":65,"2025-02":4,"2025-03":9,"2025-04":15,"2025-05":25,"2025-06":33,"2025-07":21,"2025-08":28,"2025-09":35,"2025-10":46,"2025-11":30,"2025-12":21,"2026-01":135,"2026-02":37,"2026-03":14,"2026-04":6,"2026-05":2}, NC:{"2025-01":16,"2025-03":3,"2025-07":1,"2026-01":1,"2026-02":2,"2026-04":1}, NJ:{"2024-07":1,"2025-01":177,"2025-02":8,"2025-03":13,"2025-04":21,"2025-05":14,"2025-06":17,"2025-07":9,"2025-08":18,"2025-09":10,"2025-10":12,"2025-11":10,"2025-12":19,"2026-01":104,"2026-02":44,"2026-03":23,"2026-04":28,"2026-05":11}, NY:{"2025-01":10,"2025-02":1,"2025-03":1,"2025-08":1,"2025-09":1,"2025-11":1,"2026-01":2,"2026-02":1,"2026-03":1,"2026-04":1}, OH:{"2025-01":7,"2025-02":2,"2025-03":1,"2025-04":1,"2025-05":3,"2025-06":3,"2025-07":1,"2025-08":2,"2025-09":2,"2025-11":21,"2025-12":24,"2026-01":21,"2026-02":6}, PA:{"2025-01":22,"2025-02":1,"2025-04":1,"2025-05":1,"2025-06":1,"2025-09":1,"2025-10":1,"2025-11":1,"2025-12":1,"2026-01":53,"2026-02":15,"2026-03":1,"2026-04":4}, SC:{"2025-01":2,"2025-05":1,"2025-06":1,"2025-07":1,"2025-08":2,"2025-12":1,"2026-03":1,"2026-04":1,"2026-05":1}, TX:{"2024-09":1,"2025-01":37,"2025-02":1,"2025-03":5,"2025-04":2,"2025-05":3,"2025-06":8,"2025-07":4,"2025-08":9,"2025-09":8,"2025-10":8,"2025-11":11,"2025-12":4,"2026-01":12,"2026-02":8,"2026-03":1,"2026-04":10,"2026-05":1}, VA:{"2025-01":5,"2025-04":1,"2025-05":1,"2025-06":2,"2025-07":2,"2025-08":2,"2025-09":4,"2025-11":2,"2026-01":2,"2026-02":1}},
    plans:{AZ:[{"p":"Dual Complete AZ-S001","m":34}, {"p":"AARP MA UHC AZ-002P","m":16}, {"p":"UHC Complete Care AZ-1P","m":9}, {"p":"AARP MA Essentials AZ-1","m":7}, {"p":"AARP MA UHC AZ-0003","m":6}, {"p":"AARP MA Essentials AZ-2","m":4}, {"p":"AARP MA Extras AZ-5","m":4}, {"p":"AARP MA UHC AZ-0008","m":3}], CT:[{"p":"Dual Complete CT-S2","m":55}, {"p":"Dual Complete CT-Q001","m":5}, {"p":"Dual Complete CT-S001","m":3}, {"p":"UHC Medicare Advantage CT-0002","m":1}, {"p":"UHC Medicare Advantage CT-0003","m":1}], DE:[{"p":"UHC Complete Care Support DE-5A","m":4}, {"p":"UHC Complete Care DE-4","m":2}, {"p":"AARP MA Essentials DE-3","m":1}, {"p":"AARP MA Extras DE-6","m":1}, {"p":"AARP MA UHC DE-0001","m":1}], FL:[{"p":"Dual Complete FL-Y5","m":172}, {"p":"Dual Complete FL-Y4","m":162}, {"p":"UHC Preferred Dual Complete FL-Y2","m":65}, {"p":"Dual Complete FL-D002","m":13}, {"p":"UHC MedicareMax Dual Complete FL-Y6","m":12}, {"p":"AARP MA UHC FL-0009","m":10}, {"p":"UHC The Villages Medicare Advantage FL-0","m":10}, {"p":"Dual Complete FL-D003","m":9}], NC:[{"p":"Dual Complete NC-S3","m":10}, {"p":"AARP MA UHC NC-0015","m":3}, {"p":"AARP MA UHC NC-0021","m":3}, {"p":"Dual Complete NC-D001","m":3}, {"p":"Dual Complete NC-S001","m":3}, {"p":"AARP MA UHC NC-0016","m":1}, {"p":"AARP MA UHC NC-26","m":1}], NJ:[{"p":"AARP MA UHC NJ-0005","m":214}, {"p":"Dual Complete NJ-Y001","m":181}, {"p":"AARP MA Extras NJ-7","m":93}, {"p":"AARP MA Essentials NJ-1","m":37}, {"p":"AARP MA UHC NJ-6","m":7}, {"p":"AARP MA UHC NJ-0004","m":4}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":2}, {"p":"AARP MA UHC NJ-0003","m":1}], NY:[{"p":"AARP MA UHC NY-0013","m":6}, {"p":"Dual Complete NY-S002","m":5}, {"p":"AARP MA UHC NY-34","m":4}, {"p":"AARP MA UHC NY-0012","m":2}, {"p":"Dual Complete NY-Q001","m":2}, {"p":"AARP MA UHC NY-0007","m":1}], OH:[{"p":"Dual Complete OH-S3","m":54}, {"p":"Dual Complete OH-S2","m":19}, {"p":"Dual Complete OH-D001","m":9}, {"p":"UHC Complete Care OH-18","m":5}, {"p":"Dual Complete OH-D002","m":3}, {"p":"AARP MA Extras OH-11","m":2}, {"p":"AARP MA Extras OH-10","m":1}, {"p":"AARP MA Extras OH-9","m":1}], PA:[{"p":"Dual Complete PA-S3","m":75}, {"p":"AARP MA UHC PA-0007","m":7}, {"p":"Dual Complete PA-S002","m":7}, {"p":"UHC Complete Care PA-17","m":6}, {"p":"AARP MA Extras PA-18","m":2}, {"p":"AARP MA UHC PA-0008","m":2}, {"p":"Dual Complete PA-S001","m":2}, {"p":"AARP MA UHC PA-0001","m":1}], SC:[{"p":"UHC Complete Care Support SC-7","m":6}, {"p":"UHC Complete Care SC-1","m":2}, {"p":"AARP MA UHC SC-0006","m":1}, {"p":"Dual Complete SC-S001","m":1}, {"p":"Dual Complete SC-S2","m":1}], TX:[{"p":"Dual Complete TX-S003","m":84}, {"p":"Dual Complete TX-S5","m":6}, {"p":"AARP MA UHC TX-4P","m":5}, {"p":"AARP Medicare Advantage CareFlex from UH","m":3}, {"p":"AARP MA Extras TX-27","m":3}, {"p":"AARP MA UHC TX-001P","m":3}, {"p":"UHC Complete Care TX-19","m":3}, {"p":"UHC Complete Care TX-3P","m":3}], VA:[{"p":"Dual Complete VA-Y002","m":8}, {"p":"AARP MA UHC VA-0014","m":4}, {"p":"Dual Complete VA-Q001","m":3}, {"p":"AARP MA UHC VA-0010","m":2}, {"p":"Dual Complete VA-Y001","m":2}, {"p":"Dual Complete VA-Y3","m":2}, {"p":"Dual Complete VA-Y4","m":1}]},
    agents:[{n:"Colon, Glenda",m:543,s:"FL",ss:["FL","NC","NJ","NY","OH","PA","TX","VA"],bs:{FL:216,NC:2,NJ:199,NY:16,OH:47,PA:58,TX:3,VA:2},agency:"GW Ins Group"}, {n:"Rodriguez Benitez, Alison",m:432,s:"NJ",ss:["AZ","CT","DE","FL","NC","NJ","NY","OH","PA","PR","SC","TX","VA"],bs:{AZ:88,CT:13,DE:8,FL:38,NC:22,NJ:129,NY:3,OH:31,PA:25,PR:2,SC:11,TX:56,VA:6},agency:"GW Ins Group"}, {n:"De Los Angeles, Johnny",m:231,s:"FL",ss:["CT","DE","FL","NJ","NY","PA"],bs:{CT:53,DE:1,FL:113,NJ:59,NY:4,PA:1},agency:"GW Ins Group"}, {n:"Colon, Carlos",m:223,s:"FL",ss:["AZ","FL","NJ","OH","PA","TX"],bs:{AZ:3,FL:138,NJ:17,OH:6,PA:1,TX:58},agency:"GW Ins Group"}, {n:"Balgobin, Iris",m:188,s:"NJ",ss:["AZ","FL","NJ","PA","TX","VA"],bs:{AZ:1,FL:32,NJ:129,PA:5,TX:3,VA:18},agency:"GW Ins Group"}, {n:"Miranda Rivera, Fabiola",m:53,s:"FL",ss:["FL","NJ","PA","TX"],bs:{FL:24,NJ:6,PA:13,TX:10},agency:"GW Ins Group"}, {n:"Barry, Christopher",m:51,s:"NJ",ss:["NJ"],bs:{NJ:51},agency:"GW Ins Group"}, {n:"Bartolomey Cotto, Jose",m:31,s:"FL",ss:["CT","FL","OH","TX"],bs:{CT:2,FL:13,OH:11,TX:5},agency:"GW Ins Group"}, {n:"Sinigaglia Lopez, Livia",m:13,s:"FL",ss:["FL"],bs:{FL:13},agency:"GW Ins Group"}, {n:"Gamboa, Marilyn",m:3,s:"FL",ss:["FL"],bs:{FL:3},agency:"GW Ins Group"}, {n:"Precise Insurance Brokerage Llc",m:2,s:"NY",ss:["NY"],bs:{NY:2},agency:"GW Ins Group"}, {n:"Rodriguez Cuevas, Yemili",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"GW Ins Group"}],
  },
  "Simarova Senior": {
    total:1411, uniqueAgents:10,
    states:["AZ", "CO", "CT", "FL", "LA", "MI", "NC", "NJ", "OH", "PA", "RI", "TX", "VA", "WI"],
    bobState:{AZ:{m:1,a:1}, CO:{m:180,a:6}, CT:{m:16,a:2}, FL:{m:366,a:7}, LA:{m:6,a:1}, MI:{m:8,a:2}, NC:{m:138,a:5}, NJ:{m:16,a:4}, OH:{m:18,a:4}, PA:{m:80,a:5}, RI:{m:92,a:5}, TX:{m:485,a:8}, VA:{m:2,a:2}, WI:{m:3,a:1}},
    aps:{AZ:1, CO:6, CT:2, FL:7, LA:1, MI:3, NC:5, NJ:4, OH:4, PA:5, RI:4, TX:8, VA:2, WI:1},
    monthly:{AZ:{"2026-01":2}, CO:{"2025-01":12,"2025-03":1,"2025-04":3,"2025-05":3,"2025-06":2,"2025-07":1,"2025-09":12,"2025-10":24,"2025-11":4,"2025-12":1,"2026-01":86,"2026-02":32,"2026-03":5,"2026-04":2}, CT:{"2025-01":6,"2025-08":1,"2025-09":4,"2025-10":3,"2026-01":2,"2026-02":3}, FL:{"2025-01":58,"2025-02":1,"2025-03":7,"2025-04":19,"2025-05":58,"2025-06":58,"2025-07":26,"2025-08":33,"2025-09":29,"2025-10":31,"2025-11":12,"2025-12":6,"2026-01":55,"2026-02":11,"2026-03":4,"2026-04":8,"2026-05":2}, LA:{"2026-03":1,"2026-04":5}, MI:{"2025-01":2,"2025-03":2,"2025-05":1,"2025-07":1,"2025-08":1,"2026-01":5}, NC:{"2025-01":5,"2025-03":3,"2025-04":8,"2025-05":9,"2025-06":23,"2025-07":5,"2025-08":1,"2025-09":5,"2025-10":2,"2025-11":1,"2026-01":50,"2026-02":27,"2026-03":1,"2026-04":13,"2026-05":1}, NJ:{"2025-02":1,"2025-05":2,"2025-06":2,"2025-10":1,"2026-03":2,"2026-04":4}, OH:{"2025-01":5,"2025-06":1,"2025-08":1,"2025-09":1,"2026-01":20,"2026-02":35,"2026-03":5,"2026-05":2}, PA:{"2025-01":10,"2025-02":3,"2025-04":4,"2025-05":8,"2025-06":14,"2025-07":4,"2025-08":6,"2025-09":6,"2025-10":5,"2025-11":2,"2025-12":2,"2026-01":22,"2026-02":5,"2026-04":3,"2026-05":1}, RI:{"2025-01":1,"2025-09":1,"2025-11":1,"2026-01":66,"2026-02":12,"2026-03":5,"2026-04":11,"2026-05":2}, TX:{"2024-01":1,"2025-01":38,"2025-02":6,"2025-03":3,"2025-04":40,"2025-05":43,"2025-06":31,"2025-07":15,"2025-08":27,"2025-09":53,"2025-10":25,"2025-11":7,"2025-12":4,"2026-01":150,"2026-02":38,"2026-03":26,"2026-04":21,"2026-05":1}, VA:{"2025-04":1,"2026-01":1}, WI:{"2026-02":3}},
    plans:{AZ:[{"p":"AARP MA UHC AZ-002P","m":2}], CO:[{"p":"Dual Complete CO-S4","m":180}, {"p":"Dual Complete CO-S002","m":7}, {"p":"UHC Complete Care CO-1P","m":1}], CT:[{"p":"Dual Complete CT-S2","m":15}, {"p":"Dual Complete CT-S001","m":4}], FL:[{"p":"Dual Complete FL-Y5","m":373}, {"p":"Dual Complete FL-Y4","m":20}, {"p":"AARP MA UHC FL-0006","m":6}, {"p":"UHC Preferred Dual Complete FL-Y2","m":6}, {"p":"Dual Complete FL-D003","m":4}, {"p":"AARP MA UHC FL-0009","m":3}, {"p":"Dual Complete FL-D002","m":3}, {"p":"AARP MA UHC FL-0010","m":1}], LA:[{"p":"Peoples Health Dual Complete LA-S5","m":5}, {"p":"Dual Complete LA-S001","m":1}], MI:[{"p":"Dual Complete MI-S3","m":7}, {"p":"Dual Complete MI-Y1","m":4}, {"p":"Dual Complete MI-S002","m":1}], NC:[{"p":"Dual Complete NC-S3","m":149}, {"p":"AARP MA UHC NC-0015","m":1}, {"p":"AARP MA UHC NC-24","m":1}, {"p":"AARP MA UHC NC-26","m":1}, {"p":"Dual Complete NC-D001","m":1}, {"p":"Dual Complete NC-S2","m":1}], NJ:[{"p":"Dual Complete NJ-Y001","m":9}, {"p":"AARP MA Extras NJ-7","m":1}, {"p":"AARP MA UHC NJ-0005","m":1}, {"p":"AARP MA UHC NJ-6","m":1}], OH:[{"p":"Dual Complete OH-S3","m":34}, {"p":"Dual Complete OH-S2","m":17}, {"p":"AARP MA Extras OH-10","m":4}, {"p":"AARP MA UHC OH-18","m":4}, {"p":"AARP MA Extras OH-9","m":3}, {"p":"AARP MA Essentials OH-5","m":2}, {"p":"UHC Complete Care OH-18","m":2}, {"p":"Dual Complete OH-D002","m":2}], PA:[{"p":"Dual Complete PA-S3","m":74}, {"p":"AARP MA UHC PA-0011","m":10}, {"p":"Dual Complete PA-S002","m":8}, {"p":"AARP MA Essentials PA-5","m":1}, {"p":"AARP MA UHC PA-0002","m":1}, {"p":"AARP MA UHC PA-0003","m":1}], RI:[{"p":"Dual Complete RI-S3","m":99}], TX:[{"p":"Dual Complete TX-S003","m":508}, {"p":"Dual Complete TX-Y1","m":12}, {"p":"Dual Complete TX-S4","m":4}, {"p":"Dual Complete TX-D002","m":2}, {"p":"AARP MA Extras TX-28","m":1}, {"p":"AARP MA UHC TX-001P","m":1}, {"p":"Dual Complete TX-S5","m":1}], VA:[{"p":"Dual Complete VA-Y001","m":1}, {"p":"Dual Complete VA-Y002","m":1}], WI:[{"p":"Dual Complete WI-D3","m":2}, {"p":"Dual Complete WI-D002","m":1}]},
    agents:[{n:"Lopez-aguilar, Ramon",m:514,s:"TX",ss:["CO","FL","MI","NC","NJ","RI","TX"],bs:{CO:24,FL:175,MI:1,NC:107,NJ:2,RI:3,TX:202},agency:"Simarova Senior"}, {n:"Simarova, Nikol",m:319,s:"CO",ss:["CO","CT","FL","MI","NC","NJ","OH","PA","RI","TX","VA","WI"],bs:{CO:94,CT:17,FL:21,MI:7,NC:4,NJ:83,OH:11,PA:20,RI:53,TX:4,VA:2,WI:3},agency:"Simarova Senior"}, {n:"Lopez Caro, Kimberly",m:306,s:"TX",ss:["CO","FL","MI","NC","NJ","OH","PA","TX","VA"],bs:{CO:41,FL:33,MI:2,NC:19,NJ:5,OH:49,PA:6,TX:150,VA:1},agency:"Simarova Senior"}, {n:"Fialkowski-jaraczewski, Drew",m:231,s:"TX",ss:["CO","CT","FL","OH","RI","TX"],bs:{CO:27,CT:2,FL:36,OH:7,RI:42,TX:117},agency:"Simarova Senior"}, {n:"Rodriguez, Sara",m:127,s:"FL",ss:["FL","MI","NJ","OH","PA","TX"],bs:{FL:87,MI:4,NJ:2,OH:2,PA:9,TX:23},agency:"Simarova Senior"}, {n:"Rivera Prentice, Tomas",m:87,s:"PA",ss:["AZ","NC","PA","TX"],bs:{AZ:2,NC:24,PA:59,TX:2},agency:"Simarova Senior"}, {n:"Lopez, Nelson",m:74,s:"FL",ss:["FL"],bs:{FL:74},agency:"Simarova Senior"}, {n:"Garcia Skerrett, Nestor",m:48,s:"TX",ss:["CO","LA","TX"],bs:{CO:1,LA:17,TX:30},agency:"Simarova Senior"}, {n:"Simarova Senior Solutions Llc Dba Simarova Senior Insurance Solutions",m:13,s:"RI",ss:["CO","FL","NC","PA","RI","TX"],bs:{CO:2,FL:3,NC:1,PA:2,RI:4,TX:1},agency:"Simarova Senior"}],
  },
  "KMRA Group": {
    total:1220, uniqueAgents:10,
    states:["AZ", "DE", "FL", "NJ", "PA", "TX"],
    bobState:{AZ:{m:1,a:1}, DE:{m:2,a:1}, FL:{m:7,a:4}, NJ:{m:492,a:8}, PA:{m:694,a:7}, TX:{m:24,a:1}},
    aps:{FL:3, NJ:7, PA:8, TX:1},
    monthly:{FL:{"2025-07":1,"2025-11":1,"2026-01":4,"2026-02":2}, NJ:{"2025-01":182,"2025-02":12,"2025-03":12,"2025-04":14,"2025-05":10,"2025-06":19,"2025-07":9,"2025-08":15,"2025-09":29,"2025-10":5,"2025-11":12,"2025-12":10,"2026-01":73,"2026-02":6,"2026-03":9,"2026-04":18,"2026-05":6}, PA:{"2025-01":39,"2025-02":3,"2025-03":4,"2025-04":5,"2025-05":6,"2025-06":31,"2025-07":7,"2025-08":12,"2025-09":30,"2025-10":42,"2025-11":76,"2025-12":44,"2026-01":220,"2026-02":74,"2026-03":33,"2026-04":28,"2026-05":1}, TX:{"2025-03":1,"2025-04":1,"2025-05":3,"2025-06":2,"2025-07":1,"2025-09":4,"2025-10":6,"2025-11":2,"2026-01":3,"2026-02":3}},
    plans:{FL:[{"p":"UHC Complete Care FL-14","m":2}, {"p":"Dual Complete FL-Y4","m":2}, {"p":"AARP Medicare Advantage CareFlex from UH","m":1}, {"p":"AARP MA UHC FL-0016","m":1}, {"p":"AARP MA UHC FL-0017","m":1}, {"p":"Dual Complete FL-D003","m":1}], NJ:[{"p":"Dual Complete NJ-Y001","m":221}, {"p":"AARP MA UHC NJ-0005","m":112}, {"p":"AARP MA Extras NJ-7","m":46}, {"p":"AARP MA Essentials NJ-1","m":38}, {"p":"AARP MA UHC NJ-6","m":13}, {"p":"AARP MA UHC NJ-0004","m":6}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":4}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":1}], PA:[{"p":"Dual Complete PA-S3","m":627}, {"p":"Dual Complete PA-S002","m":10}, {"p":"UHC Complete Care PA-17","m":5}, {"p":"AARP MA UHC PA-0002","m":4}, {"p":"Dual Complete PA-S001","m":3}, {"p":"AARP MA Extras PA-18","m":2}, {"p":"AARP MA UHC PA-0011","m":2}, {"p":"AARP MA UHC PA-0001","m":1}], TX:[{"p":"Dual Complete TX-S003","m":20}, {"p":"Dual Complete TX-S4","m":5}, {"p":"Dual Complete TX-Y1","m":1}]},
    agents:[{n:"Gibbs, Brittany",m:459,s:"PA",ss:["NJ","NY","PA"],bs:{NJ:208,NY:1,PA:250},agency:"KMRA Group"}, {n:"Legacy Care Agency L.l.c.",m:357,s:"PA",ss:["FL","NJ","PA"],bs:{FL:4,NJ:13,PA:340},agency:"KMRA Group"}, {n:"Pinzon, Roland",m:107,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:1,NJ:64,PA:42},agency:"KMRA Group"}, {n:"Reyes, Olga",m:99,s:"NJ",ss:["NJ"],bs:{NJ:99},agency:"KMRA Group"}, {n:"Kmra Group, Llc",m:69,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:2,NJ:65,PA:2},agency:"KMRA Group"}, {n:"Rodriguez, Mayra",m:39,s:"TX",ss:["FL","PA","TX"],bs:{FL:3,PA:10,TX:26},agency:"KMRA Group"}, {n:"Ortiz, Amanda",m:10,s:"PA",ss:["PA"],bs:{PA:10},agency:"KMRA Group"}, {n:"Acosta, Melissa",m:6,s:"PA",ss:["NJ","PA"],bs:{NJ:1,PA:5},agency:"KMRA Group"}, {n:"Landaverde, Jessenia",m:2,s:"PA",ss:["PA"],bs:{PA:2},agency:"KMRA Group"}, {n:"Sanchez, Samir",m:2,s:"NJ",ss:["NJ"],bs:{NJ:2},agency:"KMRA Group"}, {n:"Tanksley, Tammy",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"KMRA Group"}],
  },
  "Martell Multi": {
    total:1064, uniqueAgents:10,
    states:["DE", "FL", "LA", "NJ", "NY", "PA", "TX"],
    bobState:{DE:{m:1,a:1}, FL:{m:2,a:2}, LA:{m:1,a:1}, NJ:{m:513,a:10}, NY:{m:2,a:1}, PA:{m:396,a:3}, TX:{m:149,a:2}},
    aps:{NJ:10, NY:1, PA:3, TX:2},
    monthly:{NJ:{"2024-03":1,"2024-07":1,"2025-01":84,"2025-02":14,"2025-03":47,"2025-04":40,"2025-05":8,"2025-06":11,"2025-07":8,"2025-08":15,"2025-09":20,"2025-10":11,"2025-11":16,"2025-12":11,"2026-01":122,"2026-02":23,"2026-03":19,"2026-04":17,"2026-05":4}, NY:{"2026-02":1}, PA:{"2025-01":26,"2025-02":3,"2025-03":3,"2025-04":9,"2025-05":1,"2025-06":2,"2025-07":3,"2025-08":5,"2025-09":1,"2025-10":24,"2025-11":33,"2025-12":45,"2026-01":173,"2026-02":32,"2026-03":20,"2026-04":14,"2026-05":1}, TX:{"2025-01":26,"2025-02":2,"2025-03":2,"2025-05":26,"2025-06":39,"2025-07":11,"2025-08":14,"2025-09":17,"2025-10":5,"2025-11":1,"2026-01":14,"2026-02":3}},
    plans:{NJ:[{"p":"AARP MA Extras NJ-7","m":181}, {"p":"AARP MA UHC NJ-0005","m":108}, {"p":"Dual Complete NJ-Y001","m":102}, {"p":"AARP MA UHC NJ-6","m":67}, {"p":"AARP MA Essentials NJ-1","m":9}, {"p":"AARP MA UHC NJ-0004","m":3}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":1}, {"p":"AARP MA UHC NJ-0003","m":1}], NY:[{"p":"AARP MA UHC NY-34","m":1}], PA:[{"p":"Dual Complete PA-S3","m":390}, {"p":"Dual Complete PA-S001","m":2}, {"p":"AARP MA UHC PA-0002","m":1}, {"p":"AARP MA UHC PA-0010","m":1}, {"p":"UHC Complete Care PA-17","m":1}], TX:[{"p":"Dual Complete TX-S003","m":154}, {"p":"Dual Complete TX-S4","m":3}, {"p":"AARP MA Extras TX-28","m":1}, {"p":"AARP Medicare Advantage Giveback from UH","m":1}, {"p":"Dual Complete TX-D004","m":1}]},
    agents:[{n:"Fernandez, Jose",m:627,s:"PA",ss:["NJ","PA","TX"],bs:{NJ:194,PA:273,TX:160},agency:"Martell Multi"}, {n:"Uribe, Gisela",m:128,s:"NJ",ss:["FL","NJ","NY"],bs:{FL:1,NJ:126,NY:1},agency:"Martell Multi"}, {n:"Martell, Ana",m:127,s:"NJ",ss:["GA","NJ","PA","TX"],bs:{GA:1,NJ:98,PA:27,TX:1},agency:"Martell Multi"}, {n:"Padilla, Julissa",m:116,s:"PA",ss:["NJ","PA"],bs:{NJ:16,PA:100},agency:"Martell Multi"}, {n:"Brito Uribe, Gabriela",m:11,s:"NJ",ss:["NJ"],bs:{NJ:11},agency:"Martell Multi"}, {n:"Abbott, Gale",m:9,s:"NJ",ss:["NJ"],bs:{NJ:9},agency:"Martell Multi"}, {n:"Martell Multi Service Llc",m:9,s:"NJ",ss:["NJ"],bs:{NJ:9},agency:"Martell Multi"}, {n:"Polanco, Maribel",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"Martell Multi"}, {n:"Ramirez, Sergio",m:2,s:"NJ",ss:["NJ"],bs:{NJ:2},agency:"Martell Multi"}],
  },
  "TCS & Associates": {
    total:807, uniqueAgents:13,
    states:["FL", "LA", "NC", "NJ", "TX"],
    bobState:{FL:{m:274,a:5}, LA:{m:12,a:2}, NC:{m:31,a:3}, NJ:{m:22,a:6}, TX:{m:468,a:12}},
    aps:{FL:6, LA:2, NC:2, NJ:5, TX:12},
    monthly:{FL:{"2025-01":40,"2025-02":2,"2025-03":3,"2025-04":21,"2025-05":25,"2025-06":43,"2025-07":24,"2025-08":5,"2025-09":17,"2025-10":26,"2025-11":15,"2025-12":2,"2026-01":69,"2026-02":21,"2026-03":3,"2026-04":1,"2026-05":1}, LA:{"2026-02":12,"2026-04":1}, NC:{"2025-01":2,"2025-02":1,"2025-04":1,"2025-05":1,"2025-06":12,"2025-07":1,"2025-08":1,"2025-09":2,"2025-10":1,"2026-01":16,"2026-02":19,"2026-04":2}, NJ:{"2025-01":9,"2025-04":2,"2025-05":1,"2025-09":2,"2025-10":1,"2026-01":5,"2026-02":4,"2026-03":5,"2026-04":2}, TX:{"2024-07":1,"2024-08":1,"2024-09":2,"2024-11":2,"2025-01":48,"2025-02":6,"2025-03":9,"2025-04":24,"2025-05":30,"2025-06":41,"2025-07":18,"2025-08":32,"2025-09":22,"2025-10":21,"2025-11":26,"2025-12":3,"2026-01":204,"2026-02":34,"2026-03":12,"2026-04":14,"2026-05":3}},
    plans:{FL:[{"p":"Dual Complete FL-Y5","m":133}, {"p":"Dual Complete FL-Y4","m":71}, {"p":"UHC Preferred Dual Complete FL-Y2","m":34}, {"p":"Dual Complete FL-D002","m":17}, {"p":"Dual Complete FL-D006","m":15}, {"p":"UHC Preferred Dual Complete FL-D001","m":9}, {"p":"UHC MedicareMax Dual Complete FL-Y6","m":8}, {"p":"Dual Complete FL-D003","m":7}], LA:[{"p":"Peoples Health Dual Complete LA-S5","m":12}, {"p":"Dual Complete LA-S003","m":1}], NC:[{"p":"Dual Complete NC-S3","m":44}, {"p":"UHC Complete Care NC-28","m":11}, {"p":"AARP MA UHC NC-0015","m":1}, {"p":"AARP MA UHC NC-0021","m":1}, {"p":"AARP MA UHC NC-26","m":1}, {"p":"Dual Complete NC-D001","m":1}], NJ:[{"p":"AARP MA Extras NJ-7","m":20}, {"p":"Dual Complete NJ-Y001","m":7}, {"p":"AARP MA UHC NJ-0005","m":2}, {"p":"AARP MA Essentials NJ-1","m":1}, {"p":"AARP MA UHC NJ-6","m":1}], TX:[{"p":"Dual Complete TX-S003","m":255}, {"p":"Dual Complete TX-Y1","m":200}, {"p":"UHC Complete Care TX-24","m":25}, {"p":"AARP MA Extras TX-28","m":19}, {"p":"AARP MA UHC TX-001P","m":6}, {"p":"Dual Complete TX-D004","m":6}, {"p":"Dual Complete TX-S4","m":6}, {"p":"AARP MA Essentials TX-21","m":5}]},
    agents:[{n:"Clark, Sara",m:564,s:"TX",ss:["FL","LA","NC","NJ","TX"],bs:{FL:2,LA:2,NC:35,NJ:41,TX:484},agency:"TCS & Associates"}, {n:"Molina Lopez, Sergio",m:126,s:"FL",ss:["FL","TX"],bs:{FL:121,TX:5},agency:"TCS & Associates"}, {n:"King, Dawne",m:104,s:"FL",ss:["FL","NJ","TX"],bs:{FL:81,NJ:3,TX:20},agency:"TCS & Associates"}, {n:"Moreno De Molina, Rosa",m:87,s:"FL",ss:["FL","TX"],bs:{FL:60,TX:27},agency:"TCS & Associates"}, {n:"Mazzoncini, Pablo",m:65,s:"FL",ss:["FL","TX"],bs:{FL:53,TX:12},agency:"TCS & Associates"}, {n:"Castillo, Destiny",m:59,s:"TX",ss:["NJ","TX"],bs:{NJ:5,TX:54},agency:"TCS & Associates"}, {n:"Granger, Desiree",m:57,s:"TX",ss:["LA","TX"],bs:{LA:11,TX:46},agency:"TCS & Associates"}, {n:"Hoover, Theron",m:45,s:"TX",ss:["NJ","TX"],bs:{NJ:1,TX:44},agency:"TCS & Associates"}, {n:"Clark, Joshua",m:38,s:"TX",ss:["NJ","TX"],bs:{NJ:6,TX:32},agency:"TCS & Associates"}, {n:"Castillo, Lisa",m:32,s:"TX",ss:["TX"],bs:{TX:32},agency:"TCS & Associates"}, {n:"Wilds, China",m:24,s:"NC",ss:["NC"],bs:{NC:24},agency:"TCS & Associates"}, {n:"Alexander, Melissa",m:10,s:"TX",ss:["TX"],bs:{TX:10},agency:"TCS & Associates"}, {n:"Tcs & Associates Llc",m:8,s:"TX",ss:["TX"],bs:{TX:8},agency:"TCS & Associates"}, {n:"Cole, Matina",m:2,s:"FL",ss:["FL"],bs:{FL:2},agency:"TCS & Associates"}],
  },
  "AMC Care Group": {
    total:722, uniqueAgents:4,
    states:["CA", "CO", "CT", "FL", "GA", "LA", "MI", "NC", "NJ", "NY", "OH", "PA", "SC", "TX"],
    bobState:{CA:{m:2,a:2}, CO:{m:32,a:1}, CT:{m:25,a:1}, FL:{m:6,a:1}, GA:{m:1,a:1}, LA:{m:8,a:1}, MI:{m:24,a:1}, NC:{m:222,a:4}, NJ:{m:5,a:3}, NY:{m:16,a:2}, OH:{m:10,a:1}, PA:{m:40,a:2}, SC:{m:7,a:1}, TX:{m:324,a:4}},
    aps:{CA:2, CO:1, CT:1, FL:1, LA:1, MI:1, NC:2, NJ:3, NY:2, OH:1, PA:2, SC:1, TX:4},
    monthly:{CA:{"2024-09":1,"2025-10":1}, CO:{"2025-11":4,"2025-12":5,"2026-01":16,"2026-02":10}, CT:{"2025-02":1,"2025-05":2,"2025-06":3,"2025-07":1,"2025-08":1,"2025-09":4,"2025-10":7,"2025-11":3,"2026-01":6,"2026-03":2}, FL:{"2025-01":1,"2025-05":3}, LA:{"2025-01":1,"2025-09":1,"2025-11":1,"2026-01":4,"2026-02":1,"2026-03":1}, MI:{"2025-01":2,"2025-05":1,"2025-07":1,"2025-08":4,"2025-09":5,"2025-11":2,"2026-01":5,"2026-02":1}, NC:{"2024-07":2,"2025-01":25,"2025-02":1,"2025-03":3,"2025-04":4,"2025-05":15,"2025-06":12,"2025-07":8,"2025-08":7,"2025-09":25,"2025-10":11,"2025-11":19,"2025-12":6,"2026-01":43,"2026-02":9,"2026-03":6,"2026-04":5,"2026-05":5}, NJ:{"2025-01":2,"2025-07":1,"2025-08":1,"2026-01":2}, NY:{"2025-01":3,"2025-03":1,"2025-05":1,"2025-06":1,"2025-09":6,"2026-01":4}, OH:{"2025-01":2,"2025-07":2,"2025-08":1,"2025-11":3,"2026-01":3}, PA:{"2025-01":3,"2025-05":3,"2025-06":3,"2025-07":1,"2025-08":1,"2025-09":1,"2025-10":6,"2025-11":7,"2025-12":4,"2026-01":9,"2026-02":1,"2026-03":2,"2026-05":1}, SC:{"2024-11":1,"2025-01":3,"2026-01":3,"2026-03":3}, TX:{"2024-01":1,"2024-02":1,"2025-01":35,"2025-02":5,"2025-03":2,"2025-04":4,"2025-05":3,"2025-06":4,"2025-07":3,"2025-08":22,"2025-09":22,"2025-10":47,"2025-11":16,"2025-12":4,"2026-01":143,"2026-02":12,"2026-03":3,"2026-04":8,"2026-05":2}},
    plans:{CA:[{"p":"AARP MA UHC CA-004P","m":1}, {"p":"AARP MA UHC CA-44","m":1}], CO:[{"p":"Dual Complete CO-S4","m":32}, {"p":"Dual Complete CO-S002","m":2}, {"p":"AARP MA Extras CO-5","m":1}], CT:[{"p":"Dual Complete CT-Q001","m":14}, {"p":"UHC Medicare Advantage CT-0002","m":5}, {"p":"Dual Complete CT-S001","m":4}, {"p":"Dual Complete CT-S2","m":4}, {"p":"UHC Medicare Advantage CT-0003","m":3}], FL:[{"p":"UHC Complete Care FL-14","m":2}, {"p":"Dual Complete FL-D002","m":1}, {"p":"Dual Complete FL-Y5","m":1}], LA:[{"p":"Peoples Health Dual Complete LA-S5","m":4}, {"p":"Peoples Health Secure Complete","m":3}, {"p":"Peoples Health Complete Care LA-6","m":1}, {"p":"Dual Complete LA-S4","m":1}], MI:[{"p":"Dual Complete MI-S3","m":18}, {"p":"Dual Complete MI-Y1","m":2}, {"p":"Dual Complete MI-S002","m":1}], NC:[{"p":"Dual Complete NC-S3","m":165}, {"p":"AARP MA UHC NC-0015","m":18}, {"p":"Dual Complete NC-D001","m":13}, {"p":"Dual Complete NC-S001","m":3}, {"p":"AARP MA UHC NC-0021","m":2}, {"p":"AARP MA UHC NC-26","m":2}, {"p":"UHC Complete Care NC-28","m":2}, {"p":"AARP MA UHC NC-24","m":1}], NJ:[{"p":"AARP MA Extras NJ-7","m":2}, {"p":"AARP MA UHC NJ-0005","m":2}, {"p":"Dual Complete NJ-Y001","m":2}], NY:[{"p":"Dual Complete NY-S002","m":12}, {"p":"Dual Complete NY-S001","m":3}, {"p":"UHC Complete Care NY-30","m":1}], OH:[{"p":"Dual Complete OH-S2","m":6}, {"p":"Dual Complete OH-D001","m":2}, {"p":"Dual Complete OH-S3","m":2}, {"p":"AARP MA UHC OH-18","m":1}], PA:[{"p":"Dual Complete PA-S3","m":32}, {"p":"Dual Complete PA-S002","m":6}, {"p":"AARP Medicare Advantage Giveback from UH","m":1}, {"p":"AARP MA UHC PA-0002","m":1}, {"p":"UHC Complete Care PA-17","m":1}, {"p":"Dual Complete PA-S001","m":1}], SC:[{"p":"Dual Complete SC-S001","m":3}, {"p":"AARP Medicare Advantage Patriot No Rx SC","m":2}, {"p":"UHC Complete Care SC-1","m":2}, {"p":"Dual Complete SC-S2","m":2}, {"p":"AARP MA UHC SC-0006","m":1}], TX:[{"p":"Dual Complete TX-S003","m":199}, {"p":"Dual Complete TX-S5","m":71}, {"p":"Dual Complete TX-S4","m":14}, {"p":"UHC Complete Care TX-3P","m":8}, {"p":"AARP MA Essentials TX-12","m":7}, {"p":"Dual Complete TX-D007","m":6}, {"p":"UHC Complete Care TX-19","m":4}, {"p":"Dual Complete TX-Q2","m":4}]},
    agents:[{n:"Pagan Perez, Keylin",m:197,s:"TX",ss:["NJ","TX"],bs:{NJ:1,TX:196},agency:"AMC Care Group"}, {n:"Cruz Nunez, Emanuel",m:155,s:"TX",ss:["MI","NC","NY","TX"],bs:{MI:22,NC:6,NY:14,TX:113},agency:"AMC Care Group"}],
  },
  "Top Tier Health": {
    total:411, uniqueAgents:6,
    states:["CT", "DE", "FL", "NJ", "NY", "PA", "VA"],
    bobState:{CT:{m:3,a:1}, DE:{m:12,a:2}, FL:{m:24,a:3}, NJ:{m:185,a:5}, NY:{m:183,a:6}, PA:{m:3,a:2}, VA:{m:1,a:1}},
    aps:{DE:2, NJ:5, NY:6},
    monthly:{DE:{"2026-01":13}, NJ:{"2025-01":39,"2025-02":1,"2025-03":5,"2025-04":7,"2025-05":6,"2025-06":14,"2025-07":20,"2025-08":11,"2025-09":11,"2025-10":3,"2025-11":2,"2026-01":21,"2026-02":7,"2026-03":5,"2026-04":3}, NY:{"2025-01":43,"2025-02":5,"2025-03":3,"2025-04":2,"2025-05":3,"2025-06":2,"2025-07":10,"2025-08":1,"2025-09":9,"2025-10":2,"2025-12":1,"2026-01":80,"2026-02":20,"2026-03":3,"2026-04":4}},
    plans:{DE:[{"p":"UHC Complete Care Support DE-5A","m":6}, {"p":"AARP MA UHC DE-0002","m":3}, {"p":"UHC Complete Care DE-4","m":3}, {"p":"AARP MA Extras DE-6","m":1}], NJ:[{"p":"AARP MA UHC NJ-0005","m":81}, {"p":"Dual Complete NJ-Y001","m":30}, {"p":"AARP MA Extras NJ-7","m":28}, {"p":"AARP MA UHC NJ-6","m":7}, {"p":"AARP MA Essentials NJ-1","m":6}, {"p":"AARP MA UHC NJ-0004","m":3}], NY:[{"p":"AARP Medicare Advantage Patriot No Rx NY","m":66}, {"p":"AARP MA UHC NY-0005","m":52}, {"p":"AARP MA UHC NY-29","m":25}, {"p":"AARP MA UHC NY-0006","m":16}, {"p":"Dual Complete NY-S002","m":10}, {"p":"AARP MA UHC NY-0012","m":6}, {"p":"Dual Complete NY-S001","m":4}, {"p":"AARP MA UHC NY-0015","m":3}]},
    agents:[{n:"Rodriguez, Jocelyn",m:199,s:"NY",ss:["DE","FL","NJ","NY"],bs:{DE:1,FL:41,NJ:67,NY:90},agency:"Top Tier Health"}, {n:"Munoz, Joshua",m:184,s:"NY",ss:["DE","FL","NJ","NY","PR"],bs:{DE:15,FL:5,NJ:70,NY:93,PR:1},agency:"Top Tier Health"}, {n:"Rodriguez, Alice",m:11,s:"NY",ss:["NJ","NY"],bs:{NJ:3,NY:8},agency:"Top Tier Health"}, {n:"Munoz, Danilo",m:8,s:"NJ",ss:["NJ","NY"],bs:{NJ:7,NY:1},agency:"Top Tier Health"}, {n:"Dieuveuille, Gina",m:2,s:"NY",ss:["NY"],bs:{NY:2},agency:"Top Tier Health"}],
  },
  "JPM Solutions": {
    total:266, uniqueAgents:5,
    states:["AL", "DE", "FL", "NJ", "NY", "PA", "TX"],
    bobState:{AL:{m:12,a:2}, DE:{m:2,a:1}, FL:{m:14,a:3}, NJ:{m:136,a:4}, NY:{m:14,a:2}, PA:{m:57,a:1}, TX:{m:31,a:2}},
    aps:{AL:2, DE:1, FL:2, NJ:3, NY:1, PA:1, TX:2},
    monthly:{AL:{"2025-01":1,"2025-11":1,"2026-01":8,"2026-02":1,"2026-03":1}, DE:{"2026-01":2}, FL:{"2025-01":2,"2025-03":1,"2025-08":2,"2025-09":2,"2025-10":2,"2025-11":1,"2026-01":2,"2026-02":1}, NJ:{"2025-01":3,"2025-04":1,"2025-05":1,"2025-06":1,"2025-07":2,"2025-08":1,"2025-09":6,"2025-10":6,"2025-12":1,"2026-01":14,"2026-02":5,"2026-03":8,"2026-04":13,"2026-05":1}, NY:{"2025-01":1,"2026-01":4,"2026-02":1,"2026-03":2,"2026-04":1,"2026-05":1}, PA:{"2024-11":1,"2025-01":3,"2025-02":1,"2025-05":1,"2025-06":1,"2025-08":2,"2025-10":3,"2025-11":3,"2026-01":40,"2026-02":3,"2026-03":2}, TX:{"2025-01":2,"2025-02":1,"2025-09":3,"2025-10":7,"2025-11":2,"2026-01":3,"2026-02":11,"2026-03":4}},
    plans:{AL:[{"p":"Dual Complete AL-S1","m":12}], DE:[{"p":"UHC Complete Care Support DE-5A","m":2}], FL:[{"p":"Dual Complete FL-Y5","m":9}, {"p":"Dual Complete FL-Y4","m":4}], NJ:[{"p":"Dual Complete NJ-Y001","m":33}, {"p":"AARP MA UHC NJ-0005","m":19}, {"p":"AARP MA Extras NJ-7","m":8}, {"p":"AARP MA UHC NJ-0002","m":2}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":1}], NY:[{"p":"AARP MA UHC NY-0005","m":4}, {"p":"AARP MA UHC NY-0012","m":3}, {"p":"Dual Complete NY-S002","m":2}, {"p":"AARP Medicare Advantage Patriot No Rx NY","m":1}], PA:[{"p":"Dual Complete PA-S3","m":60}], TX:[{"p":"Dual Complete TX-S003","m":28}, {"p":"Dual Complete TX-S5","m":3}, {"p":"Dual Complete TX-S4","m":1}, {"p":"Dual Complete TX-Y1","m":1}]},
    agents:[{n:"Gonzalez, Juliet",m:93,s:"PA",ss:["FL","PA","TX"],bs:{FL:2,PA:60,TX:31},agency:"JPM Solutions"}, {n:"Sixon, Patricia",m:54,s:"NJ",ss:["AL","DE","FL","NJ"],bs:{AL:8,DE:2,FL:11,NJ:33},agency:"JPM Solutions"}, {n:"Barry, Karitssa",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"JPM Solutions"}],
  },
  "Origin Insurance": {
    total:5, uniqueAgents:1,
    states:["NJ"],
    bobState:{NJ:{m:5,a:1}},
    aps:{NJ:1},
    monthly:{NJ:{"2024-06":2,"2024-07":1,"2025-01":2}},
    plans:{NJ:[{"p":"Dual Complete NJ-Y001","m":3}, {"p":"AARP MA UHC NJ-0005","m":2}]},
    agents:[{n:"Puente, Sandra",m:5,s:"NJ",ss:["NJ"],bs:{NJ:5},agency:"Origin Insurance"}],
  },
  "Gandhi, Manish": {
    total:5, uniqueAgents:1,
    states:["NJ"],
    bobState:{NJ:{m:5,a:1}},
    aps:{NJ:1},
    monthly:{NJ:{"2025-01":3,"2026-01":1}},
    plans:{NJ:[{"p":"AARP MA UHC NJ-0005","m":4}]},
    agents:[{n:"Gandhi, Manish",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"Gandhi, Manish"}],
  },
  "NextGen Health": {
    total:5, uniqueAgents:1,
    states:["NJ", "PA"],
    bobState:{NJ:{m:4,a:1}, PA:{m:1,a:1}},
    aps:{NJ:1},
    monthly:{NJ:{"2026-03":4}},
    plans:{NJ:[{"p":"Dual Complete NJ-Y001","m":3}, {"p":"AARP MA Essentials NJ-1","m":1}]},
    agents:[{n:"Jimenez, Oliver",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"NextGen Health"}],
  },
};




const PLANS_BY_STATE = {
  AL:[{"p":"Dual Complete AL-S1","m":119}, {"p":"Dual Complete AL-V002","m":7}, {"p":"Dual Complete AL-D001","m":3}, {"p":"AARP MA UHC AL-6","m":1}],
  AZ:[{"p":"Dual Complete AZ-S001","m":66}, {"p":"AARP MA UHC AZ-002P","m":20}, {"p":"UHC Complete Care AZ-1P","m":15}, {"p":"AARP MA Extras AZ-5","m":10}, {"p":"AARP MA Essentials AZ-1","m":7}, {"p":"AARP MA Extras AZ-4","m":6}, {"p":"AARP MA UHC AZ-0003","m":6}, {"p":"AARP MA Essentials AZ-2","m":5}],
  CA:[{"p":"AARP MA UHC CA-004P","m":21}, {"p":"AARP MA UHC CA-0005","m":4}, {"p":"AARP MA UHC CA-0010","m":4}, {"p":"AARP MA UHC CA-006P","m":4}, {"p":"AARP MA UHC CA-021P","m":3}, {"p":"UHC Complete Care CA-18P","m":3}, {"p":"AARP MA UHC CA-023P","m":2}, {"p":"AARP Medicare Advantage Giveback from UH","m":1}],
  CO:[{"p":"Dual Complete CO-S4","m":379}, {"p":"Dual Complete CO-S002","m":25}, {"p":"AARP MA Extras CO-5","m":4}, {"p":"AARP MA Extras CO-20","m":3}, {"p":"Dual Complete CO-V001","m":2}, {"p":"AARP Medicare Advantage Patriot No Rx CO","m":1}, {"p":"AARP MA UHC CO-0013","m":1}, {"p":"UHC Complete Care CO-1P","m":1}],
  CT:[{"p":"Dual Complete CT-S2","m":338}, {"p":"Dual Complete CT-Q001","m":52}, {"p":"Dual Complete CT-S001","m":32}, {"p":"UHC Medicare Advantage CT-0002","m":9}, {"p":"UHC Medicare Advantage CT-0003","m":4}, {"p":"UHC Medicare Advantage Patriot No Rx CT-","m":1}],
  DE:[{"p":"UHC Complete Care Support DE-5A","m":222}, {"p":"AARP MA Extras DE-6","m":32}, {"p":"UHC Complete Care DE-4","m":21}, {"p":"AARP MA Essentials DE-3","m":4}, {"p":"AARP MA UHC DE-0002","m":4}, {"p":"AARP MA UHC DE-0001","m":1}],
  FL:[{"p":"Dual Complete FL-Y5","m":2411}, {"p":"Dual Complete FL-Y4","m":753}, {"p":"UHC Preferred Dual Complete FL-Y2","m":333}, {"p":"Dual Complete FL-D002","m":125}, {"p":"Dual Complete FL-D003","m":47}, {"p":"UHC Preferred Dual Complete FL-Y3","m":44}, {"p":"UHC Complete Care FL-14","m":42}, {"p":"Dual Complete FL-D006","m":40}],
  GA:[{"p":"Dual Complete GA-S3","m":24}, {"p":"Dual Complete GA-D2","m":15}, {"p":"Dual Complete GA-S2","m":8}, {"p":"Dual Complete GA-S1","m":6}, {"p":"AARP MA UHC GA-5","m":3}, {"p":"UHC Complete Care GA-3","m":1}, {"p":"UHC Complete Care Support GA-9","m":1}, {"p":"UHC Complete Care Support GS-1A","m":1}],
  LA:[{"p":"Peoples Health Dual Complete LA-S5","m":83}, {"p":"Peoples Health Secure Complete","m":14}, {"p":"Peoples Health Choices 65","m":1}, {"p":"Peoples Health Complete Care LA-6","m":1}, {"p":"Dual Complete LA-S001","m":1}, {"p":"Dual Complete LA-S003","m":1}, {"p":"Dual Complete LA-S4","m":1}],
  MI:[{"p":"Dual Complete MI-S3","m":50}, {"p":"Dual Complete MI-Y1","m":44}, {"p":"UHC Complete Care Support MI-3","m":4}, {"p":"Dual Complete MI-S002","m":4}, {"p":"AARP MA UHC MI-0001","m":2}, {"p":"AARP MA UHC MI-0002","m":2}, {"p":"Dual Complete MI-S001","m":1}],
  NC:[{"p":"Dual Complete NC-S3","m":1006}, {"p":"AARP MA UHC NC-0015","m":79}, {"p":"Dual Complete NC-D001","m":67}, {"p":"UHC Complete Care NC-28","m":26}, {"p":"AARP MA UHC NC-0021","m":25}, {"p":"AARP MA UHC NC-24","m":21}, {"p":"Dual Complete NC-S001","m":21}, {"p":"AARP MA UHC NC-26","m":16}],
  NJ:[{"p":"AARP MA UHC NJ-0005","m":2977}, {"p":"Dual Complete NJ-Y001","m":1893}, {"p":"AARP MA Extras NJ-7","m":992}, {"p":"AARP MA UHC NJ-6","m":226}, {"p":"AARP MA Essentials NJ-1","m":182}, {"p":"AARP MA UHC NJ-0004","m":100}, {"p":"AARP Medicare Advantage Patriot No Rx NJ","m":10}, {"p":"AARP MA UHC NJ-0002","m":8}],
  NY:[{"p":"AARP MA UHC NY-0005","m":119}, {"p":"AARP Medicare Advantage Patriot No Rx NY","m":86}, {"p":"Dual Complete NY-S002","m":77}, {"p":"AARP MA UHC NY-29","m":34}, {"p":"AARP MA UHC NY-0012","m":19}, {"p":"AARP MA UHC NY-0006","m":18}, {"p":"Dual Complete NY-S001","m":12}, {"p":"AARP MA UHC NY-34","m":9}],
  OH:[{"p":"Dual Complete OH-S3","m":197}, {"p":"Dual Complete OH-S2","m":122}, {"p":"Dual Complete OH-D001","m":23}, {"p":"UHC Complete Care OH-18","m":11}, {"p":"AARP MA UHC OH-18","m":7}, {"p":"AARP MA Extras OH-10","m":5}, {"p":"Dual Complete OH-D002","m":5}, {"p":"AARP MA Extras OH-9","m":4}],
  PA:[{"p":"Dual Complete PA-S3","m":2405}, {"p":"Dual Complete PA-S002","m":107}, {"p":"AARP MA UHC PA-0007","m":35}, {"p":"UHC Complete Care PA-17","m":34}, {"p":"AARP MA UHC PA-0011","m":26}, {"p":"AARP MA Extras PA-18","m":24}, {"p":"AARP MA UHC PA-0002","m":24}, {"p":"Dual Complete PA-S001","m":19}],
  RI:[{"p":"Dual Complete RI-S3","m":389}, {"p":"AARP MA UHC RI-0003","m":12}, {"p":"UHC Complete Care RI-4","m":5}, {"p":"Dual Complete RI-S001","m":2}, {"p":"AARP Medicare Advantage CareFlex from UH","m":1}, {"p":"AARP MA UHC RI-0002","m":1}, {"p":"Dual Complete RI-V001","m":1}],
  SC:[{"p":"Dual Complete SC-S001","m":10}, {"p":"AARP MA UHC SC-0004","m":9}, {"p":"UHC Complete Care Support SC-7","m":9}, {"p":"AARP MA UHC SC-0006","m":7}, {"p":"UHC Complete Care SC-1","m":7}, {"p":"Dual Complete SC-S2","m":6}, {"p":"AARP Medicare Advantage Patriot No Rx SC","m":2}, {"p":"Dual Complete SC-V001","m":2}],
  TN:[{"p":"Dual Complete TN-Y2","m":20}, {"p":"AARP Medicare Advantage Giveback from UH","m":5}, {"p":"Dual Complete TN-Y001","m":4}, {"p":"AARP MA UHC TN-0006","m":3}, {"p":"Dual Complete TN-S001","m":3}, {"p":"AARP MA UHC TC-0003","m":2}, {"p":"AARP MA UHC TN-0003","m":2}, {"p":"UHC Complete Care Support TC-6","m":1}],
  TX:[{"p":"Dual Complete TX-S003","m":2092}, {"p":"Dual Complete TX-Y1","m":243}, {"p":"Dual Complete TX-S5","m":103}, {"p":"AARP MA UHC TX-001P","m":74}, {"p":"AARP MA UHC TX-0043","m":61}, {"p":"Dual Complete TX-S4","m":53}, {"p":"Dual Complete TX-D002","m":40}, {"p":"AARP MA Extras TX-28","m":39}],
  VA:[{"p":"Dual Complete VA-Y002","m":282}, {"p":"Dual Complete VA-Y001","m":72}, {"p":"Dual Complete VA-Q001","m":20}, {"p":"AARP MA UHC VA-0004","m":17}, {"p":"Dual Complete VA-V001","m":17}, {"p":"AARP MA UHC VA-0011","m":14}, {"p":"AARP MA UHC VA-0008","m":13}, {"p":"AARP MA UHC VA-0012","m":11}],
  WI:[{"p":"Dual Complete WI-D3","m":5}, {"p":"Dual Complete WI-D002","m":1}],
};

// ── ZIP CODE DATA w/ COUNTY (real BOB, top 20 zips per state) ─────────────
const BOB_ZIP = {
  AL:[{"zip":"36104","city":"Montgomery","county":"Montgomery","m":4}, {"zip":"36701","city":"Selma","county":"Dallas","m":4}, {"zip":"35020","city":"Bessemer","county":"Jefferson","m":3}, {"zip":"35810","city":"Huntsville","county":"Madison","m":3}, {"zip":"36207","city":"Anniston","county":"Calhoun","m":3}, {"zip":"35633","city":"Florence","county":"Lauderdale","m":2}, {"zip":"35151","city":"Sylacauga","county":"Talladega","m":2}, {"zip":"35010","city":"Alexander City","county":"Tallapoosa","m":2}, {"zip":"35042","city":"Centreville","county":"Bibb","m":2}, {"zip":"36330","city":"Enterprise","county":"Coffee","m":2}, {"zip":"36303","city":"Dothan","county":"Houston","m":2}, {"zip":"36010","city":"Brundidge","county":"Pike","m":2}, {"zip":"36345","city":"Headland","county":"Henry","m":2}, {"zip":"36110","city":"Montgomery","county":"Montgomery","m":2}, {"zip":"36109","city":"Montgomery","county":"Montgomery","m":2}, {"zip":"36360","city":"Ozark","county":"Dale","m":2}, {"zip":"36350","city":"Midland City","county":"Dale","m":2}, {"zip":"35007","city":"Alabaster","county":"Shelby","m":2}, {"zip":"36867","city":"Phenix City","county":"Russell","m":2}, {"zip":"36116","city":"Montgomery","county":"Montgomery","m":2}],
  AZ:[{"zip":"85009","city":"Phoenix","county":"Maricopa","m":8}, {"zip":"85326","city":"Buckeye","county":"Maricopa","m":6}, {"zip":"85301","city":"Glendale","county":"Maricopa","m":5}, {"zip":"85031","city":"Phoenix","county":"Maricopa","m":4}, {"zip":"85745","city":"Tucson","county":"Pima","m":4}, {"zip":"85756","city":"Tucson","county":"Pima","m":4}, {"zip":"85051","city":"Phoenix","county":"Maricopa","m":4}, {"zip":"85710","city":"Tucson","county":"Pima","m":3}, {"zip":"85122","city":"Casa Grande","county":"Pinal","m":3}, {"zip":"85123","city":"Arizona City","county":"Pinal","m":3}, {"zip":"85017","city":"Phoenix","county":"Maricopa","m":3}, {"zip":"85035","city":"Phoenix","county":"Maricopa","m":3}, {"zip":"85705","city":"Tucson","county":"Pima","m":3}, {"zip":"85286","city":"Chandler","county":"Maricopa","m":3}, {"zip":"85132","city":"Florence","county":"Pinal","m":2}, {"zip":"85008","city":"Phoenix","county":"Maricopa","m":2}, {"zip":"85041","city":"Phoenix","county":"Maricopa","m":2}, {"zip":"85032","city":"Phoenix","county":"Maricopa","m":2}, {"zip":"85305","city":"Glendale","county":"Maricopa","m":2}, {"zip":"85225","city":"Chandler","county":"Maricopa","m":2}],
  CA:[{"zip":"90003","city":"Los Angeles","county":"Los Angeles","m":2}, {"zip":"90019","city":"Los Angeles","county":"Los Angeles","m":2}, {"zip":"92223","city":"Beaumont","county":"Riverside","m":2}, {"zip":"92405","city":"San Bernardino","county":"San Bernardino","m":2}, {"zip":"92835","city":"Fullerton","county":"Orange","m":2}, {"zip":"93552","city":"Palmdale","county":"Los Angeles","m":2}, {"zip":"91724","city":"Covina","county":"Los Angeles","m":2}, {"zip":"91911","city":"Chula Vista","county":"San Diego","m":2}, {"zip":"91343","city":"North Hills","county":"Los Angeles","m":2}, {"zip":"91324","city":"Northridge","county":"Los Angeles","m":2}, {"zip":"95826","city":"Sacramento","county":"Sacramento","m":2}, {"zip":"95453","city":"Lakeport","county":"Lake","m":2}, {"zip":"90061","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90046","city":"West Hollywood","county":"Los Angeles","m":1}, {"zip":"90022","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90020","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90011","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90002","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90066","city":"Los Angeles","county":"Los Angeles","m":1}, {"zip":"90063","city":"Los Angeles","county":"Los Angeles","m":1}],
  CO:[{"zip":"81501","city":"Grand Junction","county":"Mesa","m":17}, {"zip":"81401","city":"Montrose","county":"Montrose","m":14}, {"zip":"80219","city":"Denver","county":"Denver","m":13}, {"zip":"81504","city":"Grand Junction","county":"Mesa","m":13}, {"zip":"80634","city":"Greeley","county":"Weld","m":12}, {"zip":"81520","city":"Clifton","county":"Mesa","m":11}, {"zip":"80229","city":"Denver","county":"Adams","m":9}, {"zip":"81001","city":"Pueblo","county":"Pueblo","m":8}, {"zip":"80631","city":"Greeley","county":"Weld","m":8}, {"zip":"80022","city":"Commerce City","county":"Adams","m":8}, {"zip":"80013","city":"Aurora","county":"Arapahoe","m":8}, {"zip":"81521","city":"Fruita","county":"Mesa","m":8}, {"zip":"81301","city":"Durango","county":"La Plata","m":7}, {"zip":"81503","city":"Grand Junction","county":"Mesa","m":7}, {"zip":"81003","city":"Pueblo","county":"Pueblo","m":7}, {"zip":"81416","city":"Delta","county":"Delta","m":7}, {"zip":"81601","city":"Glenwood Springs","county":"Garfield","m":7}, {"zip":"80537","city":"Loveland","county":"Larimer","m":7}, {"zip":"81652","city":"Silt","county":"Garfield","m":6}, {"zip":"80015","city":"Aurora","county":"Arapahoe","m":5}],
  CT:[{"zip":"06810","city":"Danbury","county":"Fairfield","m":32}, {"zip":"06106","city":"Hartford","county":"Hartford","m":18}, {"zip":"06513","city":"New Haven","county":"New Haven","m":18}, {"zip":"06610","city":"Bridgeport","county":"Fairfield","m":18}, {"zip":"06902","city":"Stamford","county":"Fairfield","m":18}, {"zip":"06702","city":"Waterbury","county":"New Haven","m":16}, {"zip":"06854","city":"Norwalk","county":"Fairfield","m":14}, {"zip":"06608","city":"Bridgeport","county":"Fairfield","m":13}, {"zip":"06606","city":"Bridgeport","county":"Fairfield","m":13}, {"zip":"06605","city":"Bridgeport","county":"Fairfield","m":12}, {"zip":"06604","city":"Bridgeport","county":"Fairfield","m":12}, {"zip":"06051","city":"New Britain","county":"Hartford","m":11}, {"zip":"06511","city":"New Haven","county":"New Haven","m":10}, {"zip":"06450","city":"Meriden","county":"New Haven","m":9}, {"zip":"06114","city":"Hartford","county":"Hartford","m":9}, {"zip":"06226","city":"Willimantic","county":"Windham","m":9}, {"zip":"06706","city":"Waterbury","county":"New Haven","m":8}, {"zip":"06519","city":"New Haven","county":"New Haven","m":8}, {"zip":"06320","city":"New London","county":"New London","m":8}, {"zip":"06705","city":"Waterbury","county":"New Haven","m":8}],
  DE:[{"zip":"19805","city":"Wilmington","county":"New Castle","m":34}, {"zip":"19720","city":"New Castle","county":"New Castle","m":31}, {"zip":"19801","city":"Wilmington","county":"New Castle","m":17}, {"zip":"19904","city":"Dover","county":"Kent","m":15}, {"zip":"19966","city":"Millsboro","county":"Sussex","m":14}, {"zip":"19702","city":"Newark","county":"New Castle","m":13}, {"zip":"19973","city":"Seaford","county":"Sussex","m":10}, {"zip":"19901","city":"Dover","county":"Kent","m":9}, {"zip":"19713","city":"Newark","county":"New Castle","m":9}, {"zip":"19701","city":"Bear","county":"New Castle","m":9}, {"zip":"19933","city":"Bridgeville","county":"Sussex","m":8}, {"zip":"19952","city":"Harrington","county":"Kent","m":8}, {"zip":"19711","city":"Newark","county":"New Castle","m":8}, {"zip":"19802","city":"Wilmington","county":"New Castle","m":7}, {"zip":"19709","city":"Middletown","county":"New Castle","m":7}, {"zip":"19943","city":"Felton","county":"Kent","m":7}, {"zip":"19956","city":"Laurel","county":"Sussex","m":7}, {"zip":"19962","city":"Magnolia","county":"Kent","m":6}, {"zip":"19963","city":"Milford","county":"Sussex","m":6}, {"zip":"19803","city":"Wilmington","county":"New Castle","m":4}],
  FL:[{"zip":"32771","city":"Sanford","county":"Seminole","m":35}, {"zip":"33604","city":"Tampa","county":"Hillsborough","m":33}, {"zip":"32808","city":"Orlando","county":"Orange","m":32}, {"zip":"33126","city":"Miami","county":"Miami-Dade","m":29}, {"zip":"32805","city":"Orlando","county":"Orange","m":28}, {"zip":"34741","city":"Kissimmee","county":"Osceola","m":28}, {"zip":"34746","city":"Kissimmee","county":"Osceola","m":27}, {"zip":"33844","city":"Haines City","county":"Polk","m":26}, {"zip":"34744","city":"Kissimmee","county":"Osceola","m":26}, {"zip":"33610","city":"Tampa","county":"Hillsborough","m":26}, {"zip":"34471","city":"Ocala","county":"Marion","m":25}, {"zip":"32703","city":"Apopka","county":"Orange","m":25}, {"zip":"32738","city":"Deltona","county":"Volusia","m":25}, {"zip":"32244","city":"Jacksonville","county":"Duval","m":24}, {"zip":"33936","city":"Lehigh Acres","county":"Lee","m":24}, {"zip":"32901","city":"Melbourne","county":"Brevard","m":24}, {"zip":"32922","city":"Cocoa","county":"Brevard","m":23}, {"zip":"34475","city":"Ocala","county":"Marion","m":23}, {"zip":"34142","city":"Immokalee","county":"Collier","m":23}, {"zip":"33870","city":"Sebring","county":"Highlands","m":23}],
  GA:[{"zip":"39828","city":"Cairo","county":"Grady","m":6}, {"zip":"30046","city":"Lawrenceville","county":"Gwinnett","m":3}, {"zip":"30721","city":"Dalton","county":"Whitfield","m":3}, {"zip":"31750","city":"Fitzgerald","county":"Ben Hill","m":3}, {"zip":"30519","city":"Buford","county":"Gwinnett","m":3}, {"zip":"39827","city":"Cairo","county":"Grady","m":3}, {"zip":"31079","city":"Rochelle","county":"Wilcox","m":2}, {"zip":"30045","city":"Lawrenceville","county":"Gwinnett","m":2}, {"zip":"31093","city":"Warner Robins","county":"Houston","m":2}, {"zip":"31216","city":"Macon","county":"Bibb","m":2}, {"zip":"30078","city":"Snellville","county":"Gwinnett","m":1}, {"zip":"30075","city":"Roswell","county":"Fulton","m":1}, {"zip":"30017","city":"Grayson","county":"Gwinnett","m":1}, {"zip":"30021","city":"Clarkston","county":"Dekalb","m":1}, {"zip":"30047","city":"Lilburn","county":"Gwinnett","m":1}, {"zip":"30043","city":"Lawrenceville","county":"Gwinnett","m":1}, {"zip":"30315","city":"Atlanta","county":"Fulton","m":1}, {"zip":"30294","city":"Ellenwood","county":"Dekalb","m":1}, {"zip":"30120","city":"Cartersville","county":"Bartow","m":1}, {"zip":"30126","city":"Mableton","county":"Cobb","m":1}],
  LA:[{"zip":"70065","city":"Kenner","county":"Jefferson","m":5}, {"zip":"70506","city":"Lafayette","county":"Lafayette","m":4}, {"zip":"70535","city":"Eunice","county":"Saint Landry","m":4}, {"zip":"70122","city":"New Orleans","county":"Orleans","m":3}, {"zip":"70301","city":"Thibodaux","county":"Lafourche","m":3}, {"zip":"70501","city":"Lafayette","county":"Lafayette","m":3}, {"zip":"70364","city":"Houma","county":"Terrebonne","m":3}, {"zip":"71107","city":"Shreveport","county":"Caddo","m":2}, {"zip":"71418","city":"Columbia","county":"Caldwell","m":2}, {"zip":"71343","city":"Jonesville","county":"Catahoula","m":2}, {"zip":"70433","city":"Covington","county":"Saint Tammany","m":2}, {"zip":"70126","city":"New Orleans","county":"Orleans","m":2}, {"zip":"70128","city":"New Orleans","county":"Orleans","m":2}, {"zip":"70085","city":"Saint Bernard","county":"Saint Bernard","m":2}, {"zip":"70119","city":"New Orleans","county":"Orleans","m":2}, {"zip":"70363","city":"Houma","county":"Terrebonne","m":2}, {"zip":"70525","city":"Church Point","county":"Acadia","m":2}, {"zip":"70526","city":"Crowley","county":"Acadia","m":2}, {"zip":"70816","city":"Baton Rouge","county":"East Baton Rouge","m":2}, {"zip":"71360","city":"Pineville","county":"Rapides","m":2}],
  MI:[{"zip":"49507","city":"Grand Rapids","county":"Kent","m":7}, {"zip":"48126","city":"Dearborn","county":"Wayne","m":5}, {"zip":"48083","city":"Troy","county":"Oakland","m":5}, {"zip":"48071","city":"Madison Heights","county":"Oakland","m":4}, {"zip":"48073","city":"Royal Oak","county":"Oakland","m":4}, {"zip":"48342","city":"Pontiac","county":"Oakland","m":3}, {"zip":"48075","city":"Southfield","county":"Oakland","m":3}, {"zip":"48227","city":"Detroit","county":"Wayne","m":3}, {"zip":"48030","city":"Hazel Park","county":"Oakland","m":3}, {"zip":"48209","city":"Detroit","county":"Wayne","m":3}, {"zip":"49508","city":"Grand Rapids","county":"Kent","m":3}, {"zip":"49503","city":"Grand Rapids","county":"Kent","m":2}, {"zip":"48210","city":"Detroit","county":"Wayne","m":2}, {"zip":"48034","city":"Southfield","county":"Oakland","m":2}, {"zip":"48212","city":"Hamtramck","county":"Wayne","m":2}, {"zip":"48146","city":"Lincoln Park","county":"Wayne","m":2}, {"zip":"48340","city":"Pontiac","county":"Oakland","m":2}, {"zip":"49006","city":"Kalamazoo","county":"Kalamazoo","m":2}, {"zip":"49055","city":"Gobles","county":"Van Buren","m":2}, {"zip":"49093","city":"Three Rivers","county":"Saint Joseph","m":2}],
  NC:[{"zip":"28052","city":"Gastonia","county":"Gaston","m":30}, {"zip":"27610","city":"Raleigh","county":"Wake","m":25}, {"zip":"28273","city":"Charlotte","county":"Mecklenburg","m":22}, {"zip":"28215","city":"Charlotte","county":"Mecklenburg","m":17}, {"zip":"28314","city":"Fayetteville","county":"Cumberland","m":17}, {"zip":"28792","city":"Hendersonville","county":"Henderson","m":16}, {"zip":"27520","city":"Clayton","county":"Johnston","m":15}, {"zip":"28269","city":"Charlotte","county":"Mecklenburg","m":15}, {"zip":"27217","city":"Burlington","county":"Alamance","m":15}, {"zip":"28027","city":"Concord","county":"Cabarrus","m":15}, {"zip":"27215","city":"Burlington","county":"Alamance","m":14}, {"zip":"27330","city":"Sanford","county":"Lee","m":13}, {"zip":"27105","city":"Winston Salem","county":"Forsyth","m":13}, {"zip":"28348","city":"Hope Mills","county":"Cumberland","m":13}, {"zip":"27253","city":"Graham","county":"Alamance","m":13}, {"zip":"27893","city":"Wilson","county":"Wilson","m":12}, {"zip":"27284","city":"Kernersville","county":"Forsyth","m":12}, {"zip":"28306","city":"Fayetteville","county":"Cumberland","m":12}, {"zip":"27302","city":"Mebane","county":"Alamance","m":11}, {"zip":"27107","city":"Winston Salem","county":"Forsyth","m":11}],
  NJ:[{"zip":"07002","city":"Bayonne","county":"Hudson","m":494}, {"zip":"07305","city":"Jersey City","county":"Hudson","m":222}, {"zip":"08861","city":"Perth Amboy","county":"Middlesex","m":117}, {"zip":"07104","city":"Newark","county":"Essex","m":117}, {"zip":"07087","city":"Union City","county":"Hudson","m":111}, {"zip":"07307","city":"Jersey City","county":"Hudson","m":103}, {"zip":"07306","city":"Jersey City","county":"Hudson","m":97}, {"zip":"07047","city":"North Bergen","county":"Hudson","m":96}, {"zip":"07304","city":"Jersey City","county":"Hudson","m":85}, {"zip":"07083","city":"Union","county":"Union","m":77}, {"zip":"07093","city":"West New York","county":"Hudson","m":70}, {"zip":"07055","city":"Passaic","county":"Passaic","m":70}, {"zip":"07950","city":"Morris Plains","county":"Morris","m":69}, {"zip":"07107","city":"Newark","county":"Essex","m":67}, {"zip":"07036","city":"Linden","county":"Union","m":67}, {"zip":"07202","city":"Elizabeth","county":"Union","m":66}, {"zip":"07032","city":"Kearny","county":"Hudson","m":64}, {"zip":"07011","city":"Clifton","county":"Passaic","m":58}, {"zip":"08901","city":"New Brunswick","county":"Middlesex","m":58}, {"zip":"08105","city":"Camden","county":"Camden","m":51}],
  NY:[{"zip":"10463","city":"Bronx","county":"Bronx","m":8}, {"zip":"11209","city":"Brooklyn","county":"Kings","m":6}, {"zip":"10314","city":"Staten Island","county":"Richmond","m":6}, {"zip":"10023","city":"New York","county":"New York","m":5}, {"zip":"10701","city":"Yonkers","county":"Westchester","m":5}, {"zip":"10466","city":"Bronx","county":"Bronx","m":5}, {"zip":"11235","city":"Brooklyn","county":"Kings","m":5}, {"zip":"10034","city":"New York","county":"New York","m":4}, {"zip":"10033","city":"New York","county":"New York","m":4}, {"zip":"10457","city":"Bronx","county":"Bronx","m":4}, {"zip":"10589","city":"Somers","county":"Westchester","m":4}, {"zip":"11223","city":"Brooklyn","county":"Kings","m":4}, {"zip":"10306","city":"Staten Island","county":"Richmond","m":4}, {"zip":"10037","city":"New York","county":"New York","m":3}, {"zip":"11222","city":"Brooklyn","county":"Kings","m":3}, {"zip":"10472","city":"Bronx","county":"Bronx","m":3}, {"zip":"10465","city":"Bronx","county":"Bronx","m":3}, {"zip":"10471","city":"Bronx","county":"Bronx","m":3}, {"zip":"10024","city":"New York","county":"New York","m":3}, {"zip":"10458","city":"Bronx","county":"Bronx","m":3}],
  OH:[{"zip":"44102","city":"Cleveland","county":"Cuyahoga","m":23}, {"zip":"44052","city":"Lorain","county":"Lorain","m":14}, {"zip":"44053","city":"Lorain","county":"Lorain","m":13}, {"zip":"44055","city":"Lorain","county":"Lorain","m":13}, {"zip":"44004","city":"Ashtabula","county":"Ashtabula","m":13}, {"zip":"44109","city":"Cleveland","county":"Cuyahoga","m":9}, {"zip":"44111","city":"Cleveland","county":"Cuyahoga","m":8}, {"zip":"44035","city":"Elyria","county":"Lorain","m":8}, {"zip":"44030","city":"Conneaut","county":"Ashtabula","m":7}, {"zip":"43204","city":"Columbus","county":"Franklin","m":6}, {"zip":"43138","city":"Logan","county":"Hocking","m":6}, {"zip":"45014","city":"Fairfield","county":"Butler","m":6}, {"zip":"45680","city":"South Point","county":"Lawrence","m":6}, {"zip":"44077","city":"Painesville","county":"Lake","m":6}, {"zip":"45011","city":"Hamilton","county":"Butler","m":6}, {"zip":"44135","city":"Cleveland","county":"Cuyahoga","m":5}, {"zip":"44039","city":"North Ridgeville","county":"Lorain","m":5}, {"zip":"45638","city":"Ironton","county":"Lawrence","m":5}, {"zip":"44090","city":"Wellington","county":"Lorain","m":4}, {"zip":"44446","city":"Niles","county":"Trumbull","m":4}],
  PA:[{"zip":"19601","city":"Reading","county":"Berks","m":149}, {"zip":"19604","city":"Reading","county":"Berks","m":89}, {"zip":"17603","city":"Lancaster","county":"Lancaster","m":78}, {"zip":"17602","city":"Lancaster","county":"Lancaster","m":75}, {"zip":"19602","city":"Reading","county":"Berks","m":72}, {"zip":"18102","city":"Allentown","county":"Lehigh","m":51}, {"zip":"18702","city":"Wilkes Barre","county":"Luzerne","m":34}, {"zip":"18103","city":"Allentown","county":"Lehigh","m":28}, {"zip":"16101","city":"New Castle","county":"Lawrence","m":26}, {"zip":"16301","city":"Oil City","county":"Venango","m":25}, {"zip":"19605","city":"Reading","county":"Berks","m":25}, {"zip":"19606","city":"Reading","county":"Berks","m":23}, {"zip":"18201","city":"Hazleton","county":"Luzerne","m":23}, {"zip":"15401","city":"Uniontown","county":"Fayette","m":22}, {"zip":"19611","city":"Reading","county":"Berks","m":21}, {"zip":"15068","city":"New Kensington","county":"Westmoreland","m":19}, {"zip":"16503","city":"Erie","county":"Erie","m":19}, {"zip":"18052","city":"Whitehall","county":"Lehigh","m":18}, {"zip":"17404","city":"York","county":"York","m":18}, {"zip":"17046","city":"Lebanon","county":"Lebanon","m":17}],
  RI:[{"zip":"02907","city":"Providence","county":"Providence","m":46}, {"zip":"02860","city":"Pawtucket","county":"Providence","m":43}, {"zip":"02909","city":"Providence","county":"Providence","m":30}, {"zip":"02895","city":"Woonsocket","county":"Providence","m":27}, {"zip":"02863","city":"Central Falls","county":"Providence","m":25}, {"zip":"02904","city":"Providence","county":"Providence","m":18}, {"zip":"02908","city":"Providence","county":"Providence","m":17}, {"zip":"02903","city":"Providence","county":"Providence","m":12}, {"zip":"02861","city":"Pawtucket","county":"Providence","m":12}, {"zip":"02920","city":"Cranston","county":"Providence","m":12}, {"zip":"02919","city":"Johnston","county":"Providence","m":11}, {"zip":"02889","city":"Warwick","county":"Kent","m":10}, {"zip":"02852","city":"North Kingstown","county":"Washington","m":10}, {"zip":"02886","city":"Warwick","county":"Kent","m":9}, {"zip":"02888","city":"Warwick","county":"Kent","m":9}, {"zip":"02905","city":"Providence","county":"Providence","m":8}, {"zip":"02910","city":"Cranston","county":"Providence","m":8}, {"zip":"02915","city":"Riverside","county":"Providence","m":8}, {"zip":"02842","city":"Middletown","county":"Newport","m":7}, {"zip":"02840","city":"Newport","county":"Newport","m":7}],
  SC:[{"zip":"29910","city":"Bluffton","county":"Beaufort","m":6}, {"zip":"29906","city":"Beaufort","county":"Beaufort","m":3}, {"zip":"29334","city":"Duncan","county":"Spartanburg","m":2}, {"zip":"29511","city":"Aynor","county":"Horry","m":2}, {"zip":"29483","city":"Summerville","county":"Dorchester","m":2}, {"zip":"29650","city":"Greer","county":"Greenville","m":2}, {"zip":"29720","city":"Lancaster","county":"Lancaster","m":2}, {"zip":"29115","city":"Orangeburg","county":"Orangeburg","m":1}, {"zip":"29456","city":"Ladson","county":"Berkeley","m":1}, {"zip":"29418","city":"N Charleston","county":"Charleston","m":1}, {"zip":"29406","city":"North Charleston","county":"Charleston","m":1}, {"zip":"29229","city":"Columbia","county":"Richland","m":1}, {"zip":"29169","city":"Columbia","county":"Lexington","m":1}, {"zip":"29169","city":"West Columbia","county":"Lexington","m":1}, {"zip":"29526","city":"Conway","county":"Horry","m":1}, {"zip":"29468","city":"Pineville","county":"Berkeley","m":1}, {"zip":"29588","city":"Myrtle Beach","county":"Horry","m":1}, {"zip":"29611","city":"Greenville","county":"Greenville","m":1}, {"zip":"29644","city":"Fountain Inn","county":"Greenville","m":1}, {"zip":"29615","city":"Greenville","county":"Greenville","m":1}],
  TN:[{"zip":"37130","city":"Murfreesboro","county":"Rutherford","m":4}, {"zip":"37160","city":"Shelbyville","county":"Bedford","m":2}, {"zip":"37214","city":"Nashville","county":"Davidson","m":2}, {"zip":"37040","city":"Clarksville","county":"Montgomery","m":1}, {"zip":"37026","city":"Bradyville","county":"Cannon","m":1}, {"zip":"37013","city":"Antioch","county":"Davidson","m":1}, {"zip":"37042","city":"Clarksville","county":"Montgomery","m":1}, {"zip":"37137","city":"Nunnelly","county":"Hickman","m":1}, {"zip":"37087","city":"Lebanon","county":"Wilson","m":1}, {"zip":"37209","city":"Nashville","county":"Davidson","m":1}, {"zip":"37321","city":"Dayton","county":"Rhea","m":1}, {"zip":"37327","city":"Dunlap","county":"Bledsoe","m":1}, {"zip":"37406","city":"Chattanooga","county":"Hamilton","m":1}, {"zip":"37716","city":"Clinton","county":"Anderson","m":1}, {"zip":"37814","city":"Morristown","county":"Hamblen","m":1}, {"zip":"37846","city":"Philadelphia","county":"Loudon","m":1}, {"zip":"37857","city":"Rogersville","county":"Hawkins","m":1}, {"zip":"37863","city":"Pigeon Forge","county":"Sevier","m":1}, {"zip":"37870","city":"Speedwell","county":"Claiborne","m":1}, {"zip":"37915","city":"Knoxville","county":"Knox","m":1}],
  TX:[{"zip":"78040","city":"Laredo","county":"Webb","m":47}, {"zip":"78584","city":"Roma","county":"Starr","m":39}, {"zip":"78582","city":"Rio Grande City","county":"Starr","m":31}, {"zip":"78046","city":"Laredo","county":"Webb","m":29}, {"zip":"78852","city":"Eagle Pass","county":"Maverick","m":27}, {"zip":"78521","city":"Brownsville","county":"Cameron","m":26}, {"zip":"78526","city":"Brownsville","county":"Cameron","m":24}, {"zip":"77433","city":"Cypress","county":"Harris","m":23}, {"zip":"78228","city":"San Antonio","county":"Bexar","m":22}, {"zip":"77449","city":"Katy","county":"Harris","m":21}, {"zip":"78602","city":"Bastrop","county":"Bastrop","m":20}, {"zip":"77407","city":"Richmond","county":"Fort Bend","m":20}, {"zip":"77093","city":"Houston","county":"Harris","m":20}, {"zip":"78223","city":"San Antonio","county":"Bexar","m":20}, {"zip":"78207","city":"San Antonio","county":"Bexar","m":20}, {"zip":"78201","city":"San Antonio","county":"Bexar","m":19}, {"zip":"78245","city":"San Antonio","county":"Bexar","m":19}, {"zip":"77459","city":"Missouri City","county":"Fort Bend","m":19}, {"zip":"78076","city":"Zapata","county":"Zapata","m":18}, {"zip":"78233","city":"San Antonio","county":"Bexar","m":17}],
  VA:[{"zip":"23112","city":"Midlothian","county":"Chesterfield","m":16}, {"zip":"22191","city":"Woodbridge","county":"Prince William","m":11}, {"zip":"23224","city":"Richmond","county":"Richmond City","m":10}, {"zip":"23225","city":"Richmond","county":"Richmond City","m":9}, {"zip":"22304","city":"Alexandria","county":"Alexandria City","m":9}, {"zip":"23831","city":"Chester","county":"Chesterfield","m":9}, {"zip":"22193","city":"Woodbridge","county":"Prince William","m":8}, {"zip":"23223","city":"Richmond","county":"Richmond City","m":7}, {"zip":"20109","city":"Manassas","county":"Prince William","m":6}, {"zip":"20164","city":"Sterling","county":"Loudoun","m":6}, {"zip":"23234","city":"North Chesterfield","county":"Chesterfield","m":6}, {"zip":"24540","city":"Danville","county":"Danville City","m":5}, {"zip":"22554","city":"Stafford","county":"Stafford","m":5}, {"zip":"23464","city":"Virginia Beach","county":"Virginia Beach City","m":5}, {"zip":"23234","city":"Richmond","county":"Chesterfield","m":5}, {"zip":"23462","city":"Virginia Beach","county":"Virginia Beach City","m":5}, {"zip":"23504","city":"Norfolk","county":"Norfolk City","m":5}, {"zip":"20110","city":"Manassas","county":"Manassas City","m":5}, {"zip":"23234","city":"N Chesterfield","county":"Chesterfield","m":4}, {"zip":"22309","city":"Alexandria","county":"Fairfax","m":4}],
  WI:[{"zip":"54301","city":"Green Bay","county":"Brown","m":2}, {"zip":"53188","city":"Waukesha","county":"Waukesha","m":1}, {"zip":"53555","city":"Lodi","county":"Columbia","m":1}, {"zip":"54303","city":"Green Bay","county":"Brown","m":1}, {"zip":"54304","city":"Green Bay","county":"Brown","m":1}],
};

const AGENTS_TOTAL=[{n:"Viera, Jehonissi",m:745,s:"NJ",ss:["CO","FL","NC","NJ","PA","SC","TN","TX"],bs:{CO:7,FL:223,NC:119,NJ:266,PA:58,SC:11,TN:3,TX:58},agency:"Concep Care"}, {n:"Concepcion, Henry",m:740,s:"NJ",ss:["AL","CO","CT","FL","GA","MI","NJ","OH","PA","RI","TN","TX","VA","WI"],bs:{AL:20,CO:45,CT:18,FL:163,GA:15,MI:16,NJ:228,OH:65,PA:5,RI:139,TN:3,TX:5,VA:15,WI:3},agency:"Concep Care"}, {n:"Fernandez, Jonathan",m:722,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:10,NJ:509,PA:203},agency:"AllCare Mar"}, {n:"Ayala Negron, Adriana",m:659,s:"PA",ss:["CA","CT","DE","FL","NC","NJ","NY","PA","TX"],bs:{CA:1,CT:52,DE:21,FL:14,NC:3,NJ:275,NY:4,PA:278,TX:11},agency:"AllCare Mar"}, {n:"Santiago, Maria",m:629,s:"NJ",ss:["AL","CA","CT","FL","GA","LA","NJ","NY","PA","RI","TX"],bs:{AL:75,CA:1,CT:1,FL:61,GA:3,LA:61,NJ:387,NY:19,PA:4,RI:10,TX:7},agency:"AllCare Mar"}, {n:"Fernandez, Jose",m:627,s:"PA",ss:["NJ","PA","TX"],bs:{NJ:194,PA:273,TX:160},agency:"Martell Multi"}, {n:"Ortega, Carlos",m:583,s:"NC",ss:["CA","FL","LA","NC","NJ","NY","OH","PA","SC","TN","TX"],bs:{CA:1,FL:8,LA:9,NC:476,NJ:5,NY:2,OH:11,PA:35,SC:14,TN:3,TX:19},agency:"AllCare Mar"}, {n:"Clark, Sara",m:564,s:"TX",ss:["FL","LA","NC","NJ","TX"],bs:{FL:2,LA:2,NC:35,NJ:41,TX:484},agency:"TCS & Associates"}, {n:"Colon, Glenda",m:543,s:"FL",ss:["FL","NC","NJ","NY","OH","PA","TX","VA"],bs:{FL:216,NC:2,NJ:199,NY:16,OH:47,PA:58,TX:3,VA:2},agency:"GW Ins Group"}, {n:"Pirez Guzman, Christopher",m:524,s:"FL",ss:["CA","FL","NJ","PA","TX"],bs:{CA:12,FL:312,NJ:71,PA:1,TX:128},agency:"Concep Care"}, {n:"Martin, Alvorine",m:522,s:"NJ",ss:["NC","NJ","NY","PA","SC","TX"],bs:{NC:2,NJ:263,NY:11,PA:2,SC:1,TX:243},agency:"AllCare Mar"}, {n:"Vega Figueroa, Jessica",m:518,s:"NJ",ss:["CO","CT","DE","FL","NC","NJ","PA","RI","TX"],bs:{CO:4,CT:82,DE:5,FL:71,NC:45,NJ:121,PA:107,RI:30,TX:53},agency:"Concep Care"}, {n:"Lopez-aguilar, Ramon",m:514,s:"TX",ss:["CO","FL","MI","NC","NJ","RI","TX"],bs:{CO:24,FL:175,MI:1,NC:107,NJ:2,RI:3,TX:202},agency:"Simarova Senior"}, {n:"Rivera De Montes, Desiree",m:511,s:"NC",ss:["AL","AZ","CO","CT","DE","FL","GA","MI","NC","NJ","NY","OH","PA","PR","SC","TN","TX","VA"],bs:{AL:2,AZ:6,CO:41,CT:7,DE:16,FL:21,GA:37,MI:5,NC:147,NJ:78,NY:2,OH:33,PA:29,PR:1,SC:6,TN:17,TX:44,VA:19},agency:"Concep Care"}, {n:"Monsalve, Maria",m:506,s:"NJ",ss:["DE","FL","NJ","NY","PA"],bs:{DE:5,FL:3,NJ:494,NY:3,PA:1},agency:"AllCare Mar"}, {n:"Quinones Medina, Christian",m:502,s:"TX",ss:["AZ","CO","CT","FL","GA","NC","NJ","PA","SC","TX","VA"],bs:{AZ:12,CO:8,CT:58,FL:34,GA:1,NC:24,NJ:98,PA:108,SC:3,TX:154,VA:2},agency:"AllCare Mar"}, {n:"Gibbs, Brittany",m:459,s:"PA",ss:["NJ","NY","PA"],bs:{NJ:208,NY:1,PA:250},agency:"KMRA Group"}, {n:"Rodriguez Benitez, Alison",m:432,s:"NJ",ss:["AZ","CT","DE","FL","NC","NJ","NY","OH","PA","PR","SC","TX","VA"],bs:{AZ:88,CT:13,DE:8,FL:38,NC:22,NJ:129,NY:3,OH:31,PA:25,PR:2,SC:11,TX:56,VA:6},agency:"GW Ins Group"}, {n:"Moralez, Tatiana",m:425,s:"NJ",ss:["CA","CO","CT","FL","GA","NC","NJ","PA","TX","VA"],bs:{CA:15,CO:8,CT:40,FL:46,GA:1,NC:131,NJ:144,PA:6,TX:33,VA:1},agency:"Concep Care"}, {n:"Pagan, Raul",m:394,s:"FL",ss:["CO","CT","FL","NJ","PA","RI","TX"],bs:{CO:2,CT:7,FL:274,NJ:11,PA:16,RI:8,TX:76},agency:"Concep Care"}, {n:"Calderon Monserrate, Lizmarie",m:376,s:"FL",ss:["CO","FL","NJ","PA","TX","VA"],bs:{CO:28,FL:253,NJ:3,PA:2,TX:67,VA:23},agency:"Concep Care"}, {n:"Nexuscare Innovations Dba Nexuscare Insurance Agency",m:374,s:"NJ",ss:["AZ","CA","CO","CT","FL","MI","NC","NJ","NY","PA","RI","SC","TN","TX","VA"],bs:{AZ:25,CA:11,CO:16,CT:5,FL:35,MI:6,NC:3,NJ:96,NY:25,PA:49,RI:1,SC:4,TN:3,TX:84,VA:11},agency:"AllCare Mar"}, {n:"Legacy Care Agency L.l.c.",m:357,s:"PA",ss:["FL","NJ","PA"],bs:{FL:4,NJ:13,PA:340},agency:"KMRA Group"}, {n:"Nunez, Alicia",m:334,s:"VA",ss:["NJ","NY","VA"],bs:{NJ:12,NY:20,VA:302},agency:"AllCare Mar"}, {n:"Simarova, Nikol",m:319,s:"CO",ss:["CO","CT","FL","MI","NC","NJ","OH","PA","RI","TX","VA","WI"],bs:{CO:94,CT:17,FL:21,MI:7,NC:4,NJ:83,OH:11,PA:20,RI:53,TX:4,VA:2,WI:3},agency:"Simarova Senior"}, {n:"Lopez Caro, Kimberly",m:306,s:"TX",ss:["CO","FL","MI","NC","NJ","OH","PA","TX","VA"],bs:{CO:41,FL:33,MI:2,NC:19,NJ:5,OH:49,PA:6,TX:150,VA:1},agency:"Simarova Senior"}, {n:"Rodriguez-martinez, Marcos",m:302,s:"NJ",ss:["CA","FL","NC","NJ","NY","OH","RI"],bs:{CA:13,FL:1,NC:1,NJ:274,NY:6,OH:1,RI:6},agency:"AllCare Mar"}, {n:"Munoz, Francia",m:277,s:"NJ",ss:["DE","FL","NC","NJ"],bs:{DE:1,FL:1,NC:1,NJ:274},agency:"AllCare Mar"}, {n:"Fernandez Abreu, Mercedes",m:270,s:"FL",ss:["FL","NJ"],bs:{FL:219,NJ:51},agency:"AllCare Mar"}, {n:"Christopher, Ana",m:265,s:"TX",ss:["CA","CO","CT","FL","GA","NJ","PA","TX"],bs:{CA:2,CO:35,CT:59,FL:8,GA:1,NJ:8,PA:67,TX:85},agency:"AllCare Mar"}, {n:"Sanchez Vazquez, Carlos",m:256,s:"PA",ss:["FL","MI","NC","NJ","PA","TX","VA"],bs:{FL:1,MI:36,NC:9,NJ:43,PA:144,TX:18,VA:5},agency:"AllCare Mar"}, {n:"Isaac Malave, Carlos",m:245,s:"FL",ss:["CO","FL","OH","PA"],bs:{CO:1,FL:205,OH:37,PA:2},agency:"Concep Care"}, {n:"Galarza, Priscilla",m:236,s:"FL",ss:["CT","FL","NJ","NY"],bs:{CT:24,FL:191,NJ:14,NY:7},agency:"AllCare Mar"}, {n:"De Los Angeles, Johnny",m:231,s:"FL",ss:["CT","DE","FL","NJ","NY","PA"],bs:{CT:53,DE:1,FL:113,NJ:59,NY:4,PA:1},agency:"GW Ins Group"}, {n:"Fialkowski-jaraczewski, Drew",m:231,s:"TX",ss:["CO","CT","FL","OH","RI","TX"],bs:{CO:27,CT:2,FL:36,OH:7,RI:42,TX:117},agency:"Simarova Senior"}, {n:"Colon, Carlos",m:223,s:"FL",ss:["AZ","FL","NJ","OH","PA","TX"],bs:{AZ:3,FL:138,NJ:17,OH:6,PA:1,TX:58},agency:"GW Ins Group"}, {n:"Jimenez, Oliver",m:220,s:"NJ",ss:["CT","DE","FL","NC","NJ","NY","PA","TN"],bs:{CT:1,DE:13,FL:4,NC:42,NJ:134,NY:2,PA:20,TN:4},agency:"AllCare Mar"}, {n:"Garcia, Jesus",m:200,s:"NJ",ss:["FL","NJ","TX","VA"],bs:{FL:1,NJ:108,TX:90,VA:1},agency:"Concep Care"}, {n:"Rodriguez, Jocelyn",m:199,s:"NY",ss:["DE","FL","NJ","NY"],bs:{DE:1,FL:41,NJ:67,NY:90},agency:"Top Tier Health"}, {n:"Pagan Perez, Keylin",m:197,s:"TX",ss:["NJ","TX"],bs:{NJ:1,TX:196},agency:"AMC Care Group"}, {n:"Balgobin, Iris",m:188,s:"NJ",ss:["AZ","FL","NJ","PA","TX","VA"],bs:{AZ:1,FL:32,NJ:129,PA:5,TX:3,VA:18},agency:"GW Ins Group"}, {n:"Vega, Julian",m:188,s:"NJ",ss:["AL","FL","NJ","NY","TX"],bs:{AL:10,FL:14,NJ:138,NY:25,TX:1},agency:"AllCare Mar"}, {n:"Munoz, Joshua",m:184,s:"NY",ss:["DE","FL","NJ","NY","PR"],bs:{DE:15,FL:5,NJ:70,NY:93,PR:1},agency:"Top Tier Health"}, {n:"Read Jacobo, Mariela",m:180,s:"FL",ss:["FL","NJ"],bs:{FL:169,NJ:11},agency:"AllCare Mar"}, {n:"Peguero Ruiz, Paola",m:169,s:"PA",ss:["DE","FL","NJ","PA","TX"],bs:{DE:34,FL:40,NJ:6,PA:81,TX:8},agency:"AllCare Mar"}, {n:"Perez Morales, Dayanisse",m:168,s:"FL",ss:["AZ","FL","NJ","TX"],bs:{AZ:4,FL:85,NJ:5,TX:74},agency:"Concep Care"}, {n:"Cruz Nunez, Emanuel",m:155,s:"TX",ss:["MI","NC","NY","TX"],bs:{MI:22,NC:6,NY:14,TX:113},agency:"AMC Care Group"}, {n:"Concep Care Insurance Agency,",m:151,s:"RI",ss:["CO","FL","NJ","OH","RI"],bs:{CO:9,FL:6,NJ:1,OH:16,RI:119},agency:"Concep Care"}, {n:"Gonzalez Rodriguez, Jason",m:146,s:"PA",ss:["CO","FL","PA","TX"],bs:{CO:18,FL:7,PA:101,TX:20},agency:"AllCare Mar"}, {n:"Perez Ferreira, Carlos",m:146,s:"NJ",ss:["FL","NJ","NY","PA","TX"],bs:{FL:2,NJ:113,NY:27,PA:3,TX:1},agency:"AllCare Mar"}, {n:"Uribe, Gisela",m:128,s:"NJ",ss:["FL","NJ","NY"],bs:{FL:1,NJ:126,NY:1},agency:"Martell Multi"}, {n:"Martell, Ana",m:127,s:"NJ",ss:["GA","NJ","PA","TX"],bs:{GA:1,NJ:98,PA:27,TX:1},agency:"Martell Multi"}, {n:"Rodriguez, Sara",m:127,s:"FL",ss:["FL","MI","NJ","OH","PA","TX"],bs:{FL:87,MI:4,NJ:2,OH:2,PA:9,TX:23},agency:"Simarova Senior"}, {n:"Molina Lopez, Sergio",m:126,s:"FL",ss:["FL","TX"],bs:{FL:121,TX:5},agency:"TCS & Associates"}, {n:"Gil, Ramon",m:124,s:"DE",ss:["DE","NJ","NY"],bs:{DE:102,NJ:15,NY:7},agency:"AllCare Mar"}, {n:"Padilla, Julissa",m:116,s:"PA",ss:["NJ","PA"],bs:{NJ:16,PA:100},agency:"Martell Multi"}, {n:"Diaz Garcia, Jose",m:113,s:"NJ",ss:["AZ","CO","FL","MI","NC","NJ","TN","TX"],bs:{AZ:7,CO:9,FL:14,MI:6,NC:7,NJ:55,TN:4,TX:11},agency:"AllCare Mar"}, {n:"Giunto, Glorivette",m:109,s:"NJ",ss:["FL","NJ","NY"],bs:{FL:1,NJ:104,NY:4},agency:"AllCare Mar"}, {n:"Pinzon, Roland",m:107,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:1,NJ:64,PA:42},agency:"KMRA Group"}, {n:"Aljijakly, Muhammed",m:104,s:"FL",ss:["FL","NC","PA"],bs:{FL:67,NC:24,PA:13},agency:"Concep Care"}, {n:"King, Dawne",m:104,s:"FL",ss:["FL","NJ","TX"],bs:{FL:81,NJ:3,TX:20},agency:"TCS & Associates"}, {n:"Colon Perez, Yaisha",m:103,s:"FL",ss:["FL","NJ","VA"],bs:{FL:51,NJ:51,VA:1},agency:"AllCare Mar"}, {n:"Reyes, Olga",m:99,s:"NJ",ss:["NJ"],bs:{NJ:99},agency:"KMRA Group"}, {n:"Torres Ferrer, Aida",m:96,s:"OH",ss:["FL","NJ","OH","PA"],bs:{FL:35,NJ:3,OH:55,PA:3},agency:"Concep Care"}, {n:"Gonzalez, Juliet",m:93,s:"PA",ss:["FL","PA","TX"],bs:{FL:2,PA:60,TX:31},agency:"JPM Solutions"}, {n:"Liriano, Felix",m:93,s:"VA",ss:["NJ","VA"],bs:{NJ:3,VA:90},agency:"AllCare Mar"}, {n:"Acosta, Nancy",m:89,s:"NJ",ss:["DE","FL","NJ"],bs:{DE:32,FL:22,NJ:35},agency:"AllCare Mar"}, {n:"Moreno De Molina, Rosa",m:87,s:"FL",ss:["FL","TX"],bs:{FL:60,TX:27},agency:"TCS & Associates"}, {n:"Rivera Prentice, Tomas",m:87,s:"PA",ss:["AZ","NC","PA","TX"],bs:{AZ:2,NC:24,PA:59,TX:2},agency:"Simarova Senior"}, {n:"Rodriguez Rosich, Carlos",m:87,s:"PA",ss:["FL","PA","TX","VA"],bs:{FL:1,PA:80,TX:5,VA:1},agency:"AllCare Mar"}, {n:"Lopez, Nelson",m:74,s:"FL",ss:["FL"],bs:{FL:74},agency:"Simarova Senior"}, {n:"Kmra Group, Llc",m:69,s:"NJ",ss:["FL","NJ","PA"],bs:{FL:2,NJ:65,PA:2},agency:"KMRA Group"}, {n:"Mazzoncini, Pablo",m:65,s:"FL",ss:["FL","TX"],bs:{FL:53,TX:12},agency:"TCS & Associates"}, {n:"Castillo, Destiny",m:59,s:"TX",ss:["NJ","TX"],bs:{NJ:5,TX:54},agency:"TCS & Associates"}, {n:"Granger, Desiree",m:57,s:"TX",ss:["LA","TX"],bs:{LA:11,TX:46},agency:"TCS & Associates"}, {n:"Sixon, Patricia",m:54,s:"NJ",ss:["AL","DE","FL","NJ"],bs:{AL:8,DE:2,FL:11,NJ:33},agency:"JPM Solutions"}, {n:"Miranda Rivera, Fabiola",m:53,s:"FL",ss:["FL","NJ","PA","TX"],bs:{FL:24,NJ:6,PA:13,TX:10},agency:"GW Ins Group"}, {n:"Barry, Christopher",m:51,s:"NJ",ss:["NJ"],bs:{NJ:51},agency:"GW Ins Group"}, {n:"Garcia Skerrett, Nestor",m:48,s:"TX",ss:["CO","LA","TX"],bs:{CO:1,LA:17,TX:30},agency:"Simarova Senior"}, {n:"Cruz Rodriguez, Guillermo",m:47,s:"FL",ss:["FL","NC","NJ","PA","TX"],bs:{FL:22,NC:2,NJ:15,PA:2,TX:6},agency:"Concep Care"}, {n:"National Contracting Center Inc",m:47,s:"NJ",ss:["NJ"],bs:{NJ:47},agency:"AllCare Mar"}, {n:"Hoover, Theron",m:45,s:"TX",ss:["NJ","TX"],bs:{NJ:1,TX:44},agency:"TCS & Associates"}, {n:"Hyman, Ulysses",m:41,s:"DE",ss:["DE","NJ"],bs:{DE:28,NJ:13},agency:"AllCare Mar"}, {n:"Allcare Mar Agency Llc",m:40,s:"NJ",ss:["FL","NC","NJ"],bs:{FL:1,NC:1,NJ:38},agency:"AllCare Mar"}, {n:"Rodriguez, Mayra",m:39,s:"TX",ss:["FL","PA","TX"],bs:{FL:3,PA:10,TX:26},agency:"KMRA Group"}, {n:"The Rivera Montes Group Llc,",m:39,s:"NC",ss:["AZ","FL","MI","NC","NJ","PA","TN"],bs:{AZ:2,FL:1,MI:3,NC:20,NJ:4,PA:7,TN:2},agency:"Concep Care"}, {n:"Clark, Joshua",m:38,s:"TX",ss:["NJ","TX"],bs:{NJ:6,TX:32},agency:"TCS & Associates"}, {n:"Soriano, Elias",m:36,s:"NJ",ss:["NJ"],bs:{NJ:36},agency:"AllCare Mar"}, {n:"Castillo, Lisa",m:32,s:"TX",ss:["TX"],bs:{TX:32},agency:"TCS & Associates"}, {n:"Bartolomey Cotto, Jose",m:31,s:"FL",ss:["CT","FL","OH","TX"],bs:{CT:2,FL:13,OH:11,TX:5},agency:"GW Ins Group"}, {n:"Rosario, Maria",m:31,s:"FL",ss:["FL"],bs:{FL:31},agency:"AllCare Mar"}, {n:"Faulcon, Cadorsil",m:24,s:"NJ",ss:["NJ","PA"],bs:{NJ:23,PA:1},agency:"AllCare Mar"}, {n:"Wilds, China",m:24,s:"NC",ss:["NC"],bs:{NC:24},agency:"TCS & Associates"}, {n:"Rodriguez, Luis",m:22,s:"AL",ss:["AL","NJ","TN"],bs:{AL:16,NJ:4,TN:2},agency:"AllCare Mar"}, {n:"Beltran, Mindi",m:17,s:"TX",ss:["TX"],bs:{TX:17},agency:"AllCare Mar"}, {n:"Puente, Sandra",m:17,s:"NJ",ss:["NJ"],bs:{NJ:17},agency:"AllCare Mar"}, {n:"Arratia Araneda, Nicole",m:14,s:"FL",ss:["FL","NJ"],bs:{FL:10,NJ:4},agency:"AllCare Mar"}, {n:"Simarova Senior Solutions Llc Dba Simarova Senior Insurance Solutions",m:13,s:"RI",ss:["CO","FL","NC","PA","RI","TX"],bs:{CO:2,FL:3,NC:1,PA:2,RI:4,TX:1},agency:"Simarova Senior"}, {n:"Sinigaglia Lopez, Livia",m:13,s:"FL",ss:["FL"],bs:{FL:13},agency:"GW Ins Group"}, {n:"Gandhi, Manish",m:12,s:"NJ",ss:["NJ"],bs:{NJ:12},agency:"AllCare Mar"}, {n:"Brito Uribe, Gabriela",m:11,s:"NJ",ss:["NJ"],bs:{NJ:11},agency:"Martell Multi"}, {n:"Rodriguez, Alice",m:11,s:"NY",ss:["NJ","NY"],bs:{NJ:3,NY:8},agency:"Top Tier Health"}, {n:"Alexander, Melissa",m:10,s:"TX",ss:["TX"],bs:{TX:10},agency:"TCS & Associates"}, {n:"Cruz, Lissette",m:10,s:"NJ",ss:["NJ","NY"],bs:{NJ:8,NY:2},agency:"AllCare Mar"}, {n:"Ortiz, Amanda",m:10,s:"PA",ss:["PA"],bs:{PA:10},agency:"KMRA Group"}, {n:"Abbott, Gale",m:9,s:"NJ",ss:["NJ"],bs:{NJ:9},agency:"Martell Multi"}, {n:"Martell Multi Service Llc",m:9,s:"NJ",ss:["NJ"],bs:{NJ:9},agency:"Martell Multi"}, {n:"Bautista, Yanice",m:8,s:"NJ",ss:["NJ","RI"],bs:{NJ:7,RI:1},agency:"Concep Care"}, {n:"Munoz, Danilo",m:8,s:"NJ",ss:["NJ","NY"],bs:{NJ:7,NY:1},agency:"Top Tier Health"}, {n:"Tcs & Associates Llc",m:8,s:"TX",ss:["TX"],bs:{TX:8},agency:"TCS & Associates"}, {n:"Veitia Mendez, Idalmis",m:7,s:"FL",ss:["FL"],bs:{FL:7},agency:"AllCare Mar"}, {n:"Acosta, Melissa",m:6,s:"PA",ss:["NJ","PA"],bs:{NJ:1,PA:5},agency:"KMRA Group"}, {n:"Gray, Tayler",m:6,s:"NJ",ss:["NJ"],bs:{NJ:6},agency:"AllCare Mar"}, {n:"Rodriguez Contreras, Sixto",m:5,s:"NJ",ss:["NJ"],bs:{NJ:5},agency:"AllCare Mar"}, {n:"Young, Kelley",m:5,s:"FL",ss:["FL"],bs:{FL:5},agency:"Concep Care"}, {n:"Barry, Karitssa",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"JPM Solutions"}, {n:"Contreras, Natalie",m:4,s:"NJ",ss:["CT","NJ","NY"],bs:{CT:1,NJ:2,NY:1},agency:"AllCare Mar"}, {n:"Polanco, Maribel",m:4,s:"NJ",ss:["NJ"],bs:{NJ:4},agency:"Martell Multi"}, {n:"Gamboa, Marilyn",m:3,s:"FL",ss:["FL"],bs:{FL:3},agency:"GW Ins Group"}, {n:"Pujols De Gonzalez, Luz",m:3,s:"NJ",ss:["NJ"],bs:{NJ:3},agency:"AllCare Mar"}, {n:"Walker, Jamilla",m:3,s:"NJ",ss:["NJ"],bs:{NJ:3},agency:"AllCare Mar"}, {n:"Cole, Matina",m:2,s:"FL",ss:["FL"],bs:{FL:2},agency:"TCS & Associates"}, {n:"Dieuveuille, Gina",m:2,s:"NY",ss:["NY"],bs:{NY:2},agency:"Top Tier Health"}, {n:"Landaverde, Jessenia",m:2,s:"PA",ss:["PA"],bs:{PA:2},agency:"KMRA Group"}, {n:"Lopez Rivera, Jessica",m:2,s:"FL",ss:["FL"],bs:{FL:2},agency:"Concep Care"}, {n:"Marciano, Alysia",m:2,s:"FL",ss:["FL","NJ"],bs:{FL:1,NJ:1},agency:"AllCare Mar"}, {n:"Precise Insurance Brokerage Llc",m:2,s:"NY",ss:["NY"],bs:{NY:2},agency:"GW Ins Group"}, {n:"Ramirez, Sergio",m:2,s:"NJ",ss:["NJ"],bs:{NJ:2},agency:"Martell Multi"}, {n:"Sanchez, Samir",m:2,s:"NJ",ss:["NJ"],bs:{NJ:2},agency:"KMRA Group"}, {n:"Bautista Mota, Carlos",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"Concep Care"}, {n:"Elmenayer, Wafaa",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"AllCare Mar"}, {n:"Rodriguez Cuevas, Yemili",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"GW Ins Group"}, {n:"Rodriguez, Sandra",m:1,s:"TX",ss:["TX"],bs:{TX:1},agency:"Concep Care"}, {n:"Tanksley, Tammy",m:1,s:"NJ",ss:["NJ"],bs:{NJ:1},agency:"KMRA Group"}];

// TOP_PLANS computed dynamically

// PERIODS now computed dynamically in chart render - see periodsData useMemo


const CMS_URL="https://data.cms.gov/data-api/v1/dataset/d7fabe1e-d19b-4333-9eff-e80e0643f2fd/data";

const AGENTS_PER_STATE = {AL:6, AZ:10, CA:8, CO:20, CT:17, DE:15, FL:77, GA:7, LA:5, MI:11, NC:27, NJ:97, NY:29, OH:16, PA:52, RI:11, SC:7, TN:10, TX:59, VA:17, WI:2};

const LICENSES_PER_STATE = {
  AL:53,
  AZ:90,
  CA:77,
  CO:171,
  CT:163,
  DE:92,
  FL:395,
  GA:74,
  LA:31,
  MI:90,
  NC:211,
  NJ:408,
  NY:164,
  OH:124,
  PA:313,
  RI:98,
  SC:80,
  TN:91,
  TX:334,
  VA:140,
  WI:25,
};

const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+"M":n>=1e3?(n/1e3).toFixed(0)+"K":String(n||0);
const heat=v=>v>0.8?"#b91c1c":v>0.6?"#ea580c":v>0.4?"#d97706":v>0.2?"#0ea5e9":"#1e40af";

// ── BADGES ───────────────────────────────────────────────────────────────────
function CmsBadge({live}){
  return(
    <div style={{display:"inline-flex",alignItems:"center",gap:5,background:live?"#052e16":"#0a1628",border:"1px solid "+(live?"#16a34a55":"#1e40af55"),borderRadius:6,padding:"4px 10px",fontSize:10,color:live?"#86efac":"#93c5fd"}}>
      {live?"🟢":"🏛"} <span>{live?<><strong style={{color:"#4ade80"}}>LIVE</strong>  ·  CMS API 2024</>:<><strong style={{color:"#60a5fa"}}>CMS</strong> Enrollment 2024</>}</span>
    </div>
  );
}
function BobBadge(){
  return(
    <div style={{display:"inline-flex",alignItems:"center",gap:5,background:"#1a0f2e",border:"1px solid #8b5cf655",borderRadius:6,padding:"4px 10px",fontSize:10,color:"#c4b5fd"}}>
      📊 <strong style={{color:"#a78bfa"}}>BOB REAL</strong>  ·  20,788 policies  ·  776 counties  ·  4,275 zips  ·  12-15-2026
    </div>
  );
}

// ── KPI CARD ─────────────────────────────────────────────────────────────────
function KpiCard({label,value,sub,accent,icon,active,onClick,clickable}){
  return(
    <div onClick={clickable?onClick:undefined} style={{background:active?accent+"18":"#0f172a",border:(active?"2px":"1px")+" solid "+(active?accent:accent+"33"),borderRadius:12,padding:"14px 18px",flex:"1 1 148px",cursor:clickable?"pointer":"default",transition:"all 0.2s",position:"relative"}}>
      {clickable&&<div style={{position:"absolute",top:7,right:9,fontSize:9,color:active?accent:"#334155",fontWeight:700}}>{active?"● ON MAP":"TAP → MAP"}</div>}
      <div style={{fontSize:17,marginBottom:3}}>{icon}</div>
      <div style={{color:"#475569",fontSize:10,letterSpacing:1.1,textTransform:"uppercase"}}>{label}</div>
      <div style={{color:active?accent:"#f1f5f9",fontSize:21,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif",margin:"4px 0"}}>{value}</div>
      <div style={{color:accent,fontSize:11}}>{sub}</div>
    </div>
  );
}

// ── AGENCY FILTER ─────────────────────────────────────────────────────────────
function AgencyFilter({ agencies, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const selObj = selected ? agencies.find(a => a.short === selected) : null;
  return (
    <div ref={ref} style={{position:"relative",zIndex:101}}>
      <button
        onClick={() => setOpen(!open)}
        style={{background:"#0f172a",border:"2px solid "+UHC_GOLD,borderRadius:8,color:"#f1f5f9",padding:"9px 16px",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",gap:8,minWidth:200}}
      >
        <span>🏢</span>
        <span style={{flex:1,textAlign:"left",color:selected?UHC_GOLD:"#f1f5f9",fontWeight:selected?700:400}}>
          {selected || "All Agencies"}
        </span>
        {selected && (
          <span
            onClick={e=>{e.stopPropagation();onChange(null);}}
            style={{color:"#ef4444",fontSize:14,fontWeight:700,padding:"0 4px",cursor:"pointer"}}
          >✕</span>
        )}
        {!selected && <span style={{color:UHC_GOLD,fontSize:10}}>{open?"▲":"▼"}</span>}
      </button>
      {open && (
        <div style={{position:"absolute",top:"calc(100% + 6px)",left:0,background:"#0c1222",border:"1px solid "+UHC_GOLD+"66",borderRadius:10,padding:8,minWidth:280,boxShadow:"0 24px 50px #00000099",zIndex:200}}>
          <div
            onClick={()=>{onChange(null);setOpen(false);}}
            style={{padding:"8px 12px",cursor:"pointer",color:!selected?UHC_GOLD:"#94a3b8",fontSize:13,fontWeight:!selected?700:400,borderBottom:"1px solid #1e293b",marginBottom:4,display:"flex",alignItems:"center",gap:8}}
          >
            <span>🌐</span> All Agencies
            <span style={{marginLeft:"auto",color:"#334155",fontSize:11}}>20,788 policies</span>
          </div>
          {agencies.map(a => (
            <div
              key={a.short}
              onClick={()=>{onChange(a.short);setOpen(false);}}
              style={{padding:"7px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:8,borderRadius:6,background:selected===a.short?"#1e3a5f":"transparent",marginBottom:2}}
            >
              <span style={{width:14,color:"#10b981",fontSize:11}}>{selected===a.short?"✓":""}</span>
              <div style={{flex:1}}>
                <div style={{color:"#f1f5f9",fontSize:13,fontWeight:selected===a.short?700:400}}>{a.short}</div>
                <div style={{color:"#475569",fontSize:10}}>{a.states.slice(0,6).join(", ")}{a.states.length>6?"...":""}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{color:UHC_GOLD,fontWeight:700,fontSize:13}}>{a.m.toLocaleString()}</div>
                <div style={{color:"#334155",fontSize:9}}>{a.a} agents</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


// ── STATE SELECTOR ────────────────────────────────────────────────────────────
function StateSel({states,sel,onChange}){
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);
  const tog=s=>onChange(sel.includes(s)?sel.filter(x=>x!==s):[...sel,s]);
  return(
    <div ref={ref} style={{position:"relative",zIndex:100}}>
      <button onClick={()=>setOpen(!open)} style={{background:"#0f172a",border:"1px solid "+UHC_GOLD+"88",borderRadius:8,color:"#f1f5f9",padding:"9px 16px",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",gap:8,minWidth:230}}>
        <span>🗺</span>
        <span style={{flex:1,textAlign:"left"}}>{sel.length===0?"All States":sel.join(", ")}</span>
        <span style={{color:UHC_GOLD,fontSize:10}}>{open?"▲":"▼"}</span>
      </button>
      {open&&(
        <div style={{position:"absolute",top:"calc(100% + 6px)",left:0,background:"#0c1222",border:"1px solid "+UHC_GOLD+"44",borderRadius:10,padding:8,minWidth:260,maxHeight:300,overflowY:"auto",boxShadow:"0 24px 50px #00000099"}}>
          <div onClick={()=>onChange(sel.length===states.length?[]:[...states])} style={{padding:"7px 12px",cursor:"pointer",color:UHC_GOLD,fontSize:13,fontWeight:700,borderBottom:"1px solid #1e293b",marginBottom:4}}>
            {sel.length===states.length?"☑ Deselect All":"☐ Select All"}
          </div>
          {states.map(s=>(
            <div key={s} onClick={()=>tog(s)} style={{padding:"6px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:8,borderRadius:6,background:sel.includes(s)?"#1e3a5f":"transparent"}}>
              <span style={{width:14,color:"#10b981"}}>{sel.includes(s)?"✓":""}</span>
              <span style={{fontWeight:700,color:"#f1f5f9",minWidth:30}}>{s}</span>
              <span style={{flex:1,color:"#94a3b8",fontSize:12}}>{SNAME[s]||s}</span>
              <span style={{color:"#334155",fontSize:11}}>{fmt(BOB[s]?BOB[s].m:0)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── COUNTY PANEL ──────────────────────────────────────────────────────────────
function CPanel({county,mode,onClose}){
  if(!county)return null;
  const{fips,county:cName,state,bobM,eligible,maEnrolled,ffsGap,pen,agents,isLive}=county;
  const mc=mode==="eligible"?ELIGIBLE:ENROLL;
  return(
    <div style={{position:"absolute",top:12,right:12,width:292,zIndex:300,background:"#080e1d",border:"1.5px solid "+mc+"88",borderRadius:14,overflow:"hidden",boxShadow:"0 20px 40px #000000aa"}}>
      <style>{"@keyframes pIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}} .cp{animation:pIn 0.18s ease}"}</style>
      <div className="cp">
        <div style={{background:"linear-gradient(135deg,#001a5e,#002677)",padding:"13px 15px",borderBottom:"2px solid "+mc}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:17,color:"#fff"}}>{cName} County</div>
              <div style={{color:"#93c5fd",fontSize:11,marginTop:2}}>{SNAME[state]||state}  ·  FIPS {fips}</div>
            </div>
            <button onClick={onClose} style={{background:"#ffffff15",border:"1px solid #ffffff25",borderRadius:6,color:"#94a3b8",cursor:"pointer",padding:"2px 8px",fontSize:14,marginLeft:8}}>✕</button>
          </div>
          <div style={{marginTop:10,display:"inline-flex",alignItems:"center",gap:8,background:mc+"22",borderRadius:8,padding:"6px 12px",border:"1px solid "+mc+"44"}}>
            <span style={{color:mc,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif",fontSize:26}}>
              {mode==="eligible"?fmt(eligible):fmt(bobM||0)}
            </span>
            <div>
              <div style={{color:"#fff",fontSize:11,fontWeight:600}}>{mode==="eligible"?"MA-Eligible (CMS LIVE)":"Real BOB Members"}</div>
              <div style={{color:"#93c5fd",fontSize:10}}>{mode==="eligible"?"Source: CMS API 2024":"Source: ACM BOB 12-15-2026"}</div>
            </div>
          </div>
        </div>
        <div style={{padding:"7px 15px",background:"#0d1f3c",borderBottom:"1px solid #1e293b",display:"flex",gap:6,flexWrap:"wrap"}}>
          <CmsBadge live={isLive}/><BobBadge/>
        </div>
        <div style={{padding:"13px 15px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:12}}>
            {[["BOB Members",fmt(bobM||0),"#a78bfa"],["MA-Eligible",fmt(eligible),ELIGIBLE],["MA Penetration",pen+"%",UHC_GOLD],["In FFS (avail)",fmt(ffsGap),"#f97316"],["Already in MA",fmt(maEnrolled),"#0ea5e9"],["Agents (state)",agents,"#8b5cf6"]].map(([l,v,c])=>(
              <div key={l} style={{background:"#0f172a",borderRadius:7,padding:"9px 10px",border:"1px solid "+c+"22"}}>
                <div style={{color:"#475569",fontSize:9,textTransform:"uppercase",letterSpacing:0.7,marginBottom:3}}>{l}</div>
                <div style={{color:c,fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:15}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{marginBottom:11}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{color:"#475569",fontSize:10}}>MA Penetration Rate</span>
              <span style={{color:UHC_GOLD,fontWeight:700,fontSize:10}}>{pen}%</span>
            </div>
            <div style={{background:"#1e293b",borderRadius:4,height:7,overflow:"hidden"}}>
              <div style={{width:Math.min(pen,100)+"%",height:"100%",background:"linear-gradient(90deg,"+UHC_BLUE+","+UHC_GOLD+")",borderRadius:4}}/>
            </div>
          </div>
          <div style={{background:"#0a0f1e",border:"1px solid "+UHC_GOLD+"33",borderRadius:7,padding:"9px 12px"}}>
            <div style={{color:"#fbbf24",fontSize:11,lineHeight:1.5}}>
              💡 With state leads in <strong>{cName}</strong>, agents can add up to <strong style={{color:UHC_GOLD}}>+{fmt(Math.round(eligible*0.03))} new enrollments</strong>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── COUNTY MAP ────────────────────────────────────────────────────────────────
function CountyMap({selStates,mode,setMode}){
  const svgRef=useRef(null);
  const cRef=useRef(null);
  const cmsRef=useRef({});
  const modeRef=useRef(mode);
  const[geo,setGeo]=useState(null);
  const[topoOK,setTopoOK]=useState(false);
  const[selC,setSelC]=useState(null);
  const[tip,setTip]=useState(null);
  const[loading,setLoading]=useState(true);
  const[err,setErr]=useState(null);
  const[cms,setCms]=useState({});
  const[cmsLoad,setCmsLoad]=useState(false);
  const[cmsLoaded,setCmsLoaded]=useState(new Set());

  useEffect(()=>{
    if(window.topojson){setTopoOK(true);return;}
    const s=document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js";
    s.onload=()=>setTopoOK(true);
    s.onerror=()=>setErr("Could not load map library.");
    document.head.appendChild(s);
  },[]);

  useEffect(()=>{
    if(!topoOK)return;
    fetch("https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json")
      .then(r=>r.json()).then(d=>{setGeo(d);setLoading(false);})
      .catch(()=>{setErr("Could not load county map.");setLoading(false);});
  },[topoOK]);

  // Fetch CMS eligible data - loads states on demand, batches up to 4 at a time
  // Keep refs in sync for D3 event handlers
  useEffect(()=>{cmsRef.current=cms;},[cms]);
  useEffect(()=>{modeRef.current=mode;},[mode]);

  useEffect(()=>{
    if(mode!=="eligible")return;
    // Which states to fetch: selected states (or all 21 if national view, batch 4)
    const wantStates = selStates.length > 0 ? selStates : Object.keys(BOB);
    const toFetch = wantStates.filter(s=>!cmsLoaded.has(s)).slice(0,4);
    if(!toFetch.length)return;
    setCmsLoad(true);
    Promise.all(toFetch.map(st=>{
      const url2025=CMS_URL+"?filter[BENE_GEO_LVL]=County&filter[BENE_STATE_ABRVTN]="+st+"&filter[YEAR]=2025&filter[MONTH]=Year&size=200";
      const url2024=CMS_URL+"?filter[BENE_GEO_LVL]=County&filter[BENE_STATE_ABRVTN]="+st+"&filter[YEAR]=2024&filter[MONTH]=Year&size=200";
      return fetch(url2025).then(r=>r.json()).then(data=>{
        if(Array.isArray(data)&&data.length>0) return {st,data,year:2025};
        return fetch(url2024).then(r=>r.json()).then(data=>({st,data,year:2024}));
      }).catch(()=>({st,data:[],year:2024}));
    })).then(results=>{
      const nd={};
      results.forEach(({st,data})=>{
        if(!Array.isArray(data))return;
        data.forEach(row=>{
          const f5=(row.BENE_FIPS_CD||"").trim();
          if(!f5||f5.length<5)return;
          const eli=parseInt(row.A_B_TOT_BENES)||0;
          const ma=parseInt(row.MA_AND_OTH_BENES)||0;
          nd[f5]={eligible:eli,maEnrolled:ma,ffsGap:Math.max(0,eli-ma),
            pen:eli>0?Math.round(ma/eli*100):0,
            cName:(row.BENE_COUNTY_DESC||"").replace(" County","").trim(),
            st,isLive:true};
        });
      });
      setCms(prev=>Object.assign({},prev,nd));
      setCmsLoaded(prev=>new Set([...prev,...toFetch]));
      setCmsLoad(false);
    });
  },[selStates,mode,cmsLoaded]);

  const maxBob=useMemo(()=>Math.max(...Object.values(FIPS_BOB).map(d=>d.m),1),[]);
  const maxEli=useMemo(()=>{
    const v=Object.values(cms).map(d=>d.eligible).filter(x=>x>0);
    return v.length>0?Math.max(...v):500000;
  },[cms]);

  const bobScale=useMemo(()=>d3.scaleSequential().domain([0,maxBob]).interpolator(t=>{
    if(t<0.001)return"#111827";
    if(t<0.33)return d3.interpolateRgb("#0f2a5e","#0ea5e9")(t/0.33);
    if(t<0.66)return d3.interpolateRgb("#0ea5e9",UHC_GOLD)((t-0.33)/0.33);
    return d3.interpolateRgb(UHC_GOLD,"#dc2626")((t-0.66)/0.34);
  }),[maxBob]);

  const eliScale=useMemo(()=>d3.scaleSequential().domain([0,maxEli]).interpolator(t=>{
    if(t<0.001)return"#071a0f";
    if(t<0.33)return d3.interpolateRgb("#052e16","#16a34a")(t/0.33);
    if(t<0.66)return d3.interpolateRgb("#16a34a","#86efac")((t-0.33)/0.33);
    return d3.interpolateRgb("#86efac","#ffffff")((t-0.66)/0.34);
  }),[maxEli]);

  const mc=mode==="eligible"?ELIGIBLE:ENROLL;


  // ── EFFECT A: Draw map STRUCTURE (paths, borders, labels) ─────────────────
  // Only re-runs when geography or state selection changes - NOT on cms/mode
  useEffect(()=>{
    if(!geo||!svgRef.current||!window.topojson)return;
    const topo=window.topojson;
    const W=cRef.current.clientWidth;
    const selF=new Set((selStates||[]).map(s=>SFIPS[s]).filter(Boolean));
    const allSt=topo.feature(geo,geo.objects.states);
    const allCo=topo.feature(geo,geo.objects.counties);
    const visSt=selF.size>0?{type:"FeatureCollection",features:allSt.features.filter(f=>selF.has(String(f.id).padStart(2,"0")))}:allSt;
    const visCo=selF.size>0?{type:"FeatureCollection",features:allCo.features.filter(f=>selF.has(String(f.id).padStart(5,"0").slice(0,2)))}:allCo;
    const PAD=24;
    const tp=d3.geoAlbersUsa().fitExtent([[0,0],[W,500]],visSt);
    const tp2=d3.geoPath().projection(tp);
    const b=tp2.bounds(visSt);
    const bW=Math.max(b[1][0]-b[0][0],1),bH=Math.max(b[1][1]-b[0][1],1);
    const H=Math.min(Math.max(Math.round(W*(bH/bW))+PAD*2,280),620);
    const svg=d3.select(svgRef.current).attr("width",W).attr("height",H);
    svg.selectAll("*").remove();
    svg.append("rect").attr("width",W).attr("height",H).attr("fill","#040911");
    const proj=d3.geoAlbersUsa().fitExtent([[PAD,PAD],[W-PAD,H-PAD]],visSt);
    const path=d3.geoPath().projection(proj);
    const g=svg.append("g");

    // Draw county paths with placeholder fill - Effect B will color them
    g.selectAll("path.co").data(visCo.features).join("path").attr("class","co")
      .attr("d",path)
      .attr("fill","#0d1117")
      .attr("stroke","#05080f")
      .attr("stroke-width",selF.size===1?0.5:0.25)
      .style("cursor","pointer")
      .on("mouseover",function(event,d){
        const f5=String(d.id).padStart(5,"0");
        const sf=f5.slice(0,2),st=FSMAP[sf]; if(!st)return;
        const r=FIPS_BOB[f5],cr=cmsRef.current[f5];
        const modeNow=modeRef.current;
        const val=modeNow==="eligible"?(cr?cr.eligible:0):(r?r.m:0);
        const cName=cr?cr.cName:(r?r.c:f5);
        const mc=modeNow==="eligible"?ELIGIBLE:ENROLL;
        d3.select(this).attr("stroke",mc).attr("stroke-width",2).raise();
        setTip({x:event.offsetX,y:event.offsetY,f5,st,val,cName,hasCms:!!cr});
      })
      .on("mousemove",function(event){setTip(p=>p?Object.assign({},p,{x:event.offsetX,y:event.offsetY}):null);})
      .on("mouseout",function(){
        const selFSize=new Set((selStates||[]).map(s=>SFIPS[s]).filter(Boolean)).size;
        d3.select(this).attr("stroke","#05080f").attr("stroke-width",selFSize===1?0.5:0.25);
        setTip(null);
      })
      .on("click",function(event,d){
        event.stopPropagation();
        const f5=String(d.id).padStart(5,"0");
        const sf=f5.slice(0,2),st=FSMAP[sf]; if(!st)return;
        const r=FIPS_BOB[f5],cr=cmsRef.current[f5];
        const modeNow=modeRef.current;
        const eli=cr?cr.eligible:Math.round((ELIGIBLE_ST[st]||0)/20);
        const ma=cr?cr.maEnrolled:Math.round(eli*0.55);
        const p=cr?cr.pen:Math.round(ma/Math.max(eli,1)*100);
        const cName=cr?cr.cName:(r?r.c:f5);
        setSelC({fips:f5,county:cName,state:st,bobM:r?r.m:0,
          eligible:eli,maEnrolled:ma,ffsGap:cr?cr.ffsGap:Math.max(0,eli-ma),
          pen:p,agents:BOB[st]?BOB[st].a:0,isLive:!!cr});
      });

    // State borders
    g.append("path").datum(topo.mesh(geo,geo.objects.states,
      selF.size>0?(a,b)=>selF.has(String(a.id).padStart(2,"0"))||selF.has(String(b.id).padStart(2,"0")):(a,b)=>a!==b))
      .attr("fill","none").attr("stroke","#4b6a9a")
      .attr("stroke-width",selF.size<=2?1.4:0.9).attr("d",path);

    // State labels (national view or many states)
    if(selF.size===0||selF.size>6){
      g.selectAll("text.sl").data(visSt.features).join("text").attr("class","sl")
        .attr("transform",d=>{const c=path.centroid(d);return c&&isFinite(c[0])?"translate("+c+")":"translate(-999,-999)";})
        .attr("text-anchor","middle").attr("dy","0.35em")
        .attr("fill","rgba(255,255,255,0.4)").attr("font-size",9)
        .attr("font-family","'DM Sans',sans-serif").attr("font-weight","700")
        .attr("pointer-events","none").text(d=>FSMAP[String(d.id).padStart(2,"0")]||"");
    }

    // County name labels (1-3 states selected)
    if(selF.size>=1&&selF.size<=3){
      const labeled=visCo.features.filter(d=>{
        const f5=String(d.id).padStart(5,"0");
        return FIPS_BOB[f5]||cmsRef.current[f5];
      });
      g.selectAll("text.cl").data(labeled).join("text").attr("class","cl")
        .attr("transform",d=>{const c=path.centroid(d);return c&&isFinite(c[0])?"translate("+c+")":"translate(-999,-999)";})
        .attr("text-anchor","middle").attr("dy","0.35em")
        .attr("fill","rgba(255,255,255,0.92)").attr("font-size",selF.size===1?9:7)
        .attr("font-family","'DM Sans',sans-serif").attr("font-weight","600")
        .attr("pointer-events","none")
        .attr("stroke","#040911").attr("stroke-width","2.5").attr("paint-order","stroke")
        .text(d=>{
          const f5=String(d.id).padStart(5,"0");
          const cr=cmsRef.current[f5],r=FIPS_BOB[f5];
          const n=cr?cr.cName:(r?r.c:"");
          return n.length>11?n.slice(0,10)+"...":n;
        });
    }

    // Gold border on selected states
    if(selF.size>0){
      g.selectAll("path.hl").data(visSt.features).join("path").attr("class","hl")
        .attr("fill","none").attr("stroke",UHC_GOLD).attr("stroke-width",1.5)
        .attr("opacity",0.7).attr("d",path);
    }
  },[geo,selStates,topoOK]);

  // ── EFFECT B: Update county FILL COLORS only (no full redraw) ─────────────
  // Runs whenever mode, cms data, or color scales change
  // This is the key fix: colors update as CMS data streams in
  useEffect(()=>{
    if(!svgRef.current)return;
    const svgEl=d3.select(svgRef.current);
    svgEl.selectAll("path.co").attr("fill",function(){
      const d=d3.select(this).datum();
      if(!d)return"#0d1117";
      const f5=String(d.id).padStart(5,"0");
      const sf=f5.slice(0,2),st=FSMAP[sf];
      if(mode==="eligible"){
        if(cms[f5]&&cms[f5].eligible>0) return eliScale(cms[f5].eligible);
        // Dim proportional fallback while CMS loads
        if(st&&ELIGIBLE_ST[st]){
          const stCo=Object.values(FIPS_BOB).filter(x=>x.s===st).length||12;
          return eliScale(Math.round(ELIGIBLE_ST[st]/Math.max(stCo,12))*0.2);
        }
        return"#071a0f";
      }
      // BOB mode
      const r=FIPS_BOB[f5];
      if(r)return bobScale(r.m);
      return(st&&BOB[st]&&BOB[st].m>0)?"#131d30":"#0d1117";
    });
    // Update stroke highlight color for mode
    const mc=mode==="eligible"?ELIGIBLE:ENROLL;
    svgEl.selectAll("path.co")
      .on("mouseover.color",function(event,d){
        d3.select(this).attr("stroke",mc).attr("stroke-width",2).raise();
      });
  },[mode,cms,eliScale,bobScale]);



  useEffect(()=>{setSelC(null);},[selStates,mode]);

  const leg=mode==="eligible"?"linear-gradient(90deg,#052e16,#16a34a,#86efac,#fff)":"linear-gradient(90deg,#0f2a5e,#0ea5e9,"+UHC_GOLD+",#dc2626)";

  return(
    <div>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,flexWrap:"wrap"}}>
        <span style={{color:"#475569",fontSize:12,fontWeight:600}}>MAP LAYER:</span>
        {[["bob","📊 BOB Members (by county)",ENROLL],["eligible","🏥 MA-Eligible CMS (LIVE)",ELIGIBLE]].map(([m,label,color])=>(
          <button key={m} onClick={()=>setMode(m)} style={{background:mode===m?color+"22":"#0f172a",border:(mode===m?"2":"1")+"px solid "+(mode===m?color:color+"44"),borderRadius:8,color:mode===m?color:"#475569",padding:"8px 16px",cursor:"pointer",fontSize:13,fontWeight:mode===m?700:400,transition:"all 0.2s"}}>{label}</button>
        ))}
        {cmsLoad&&<span style={{color:ELIGIBLE,fontSize:12}}>⏳ Loading CMS county data...</span>}
        {!cmsLoad&&mode==="eligible"&&<span style={{color:"#334155",fontSize:11,marginLeft:"auto"}}>
          {Object.keys(cms).length > 0 ? "🟢 "+Object.keys(cms).length+" counties loaded from CMS" : "Tap to load CMS data"}
        </span>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <span style={{color:"#475569",fontSize:11}}>Low</span>
        <div style={{width:180,height:9,borderRadius:3,background:leg}}/>
        <span style={{color:"#475569",fontSize:11}}>High</span>
        <span style={{color:"#334155",fontSize:11,marginLeft:"auto"}}>
          {selStates.length>0?"Zoom: "+selStates.join(", "):"National View"}
          {selStates.length>0&&selStates.length<=3&&<span style={{color:ELIGIBLE}}>  ·  County labels active</span>}
        </span>
      </div>
      <div ref={cRef} style={{position:"relative",background:"#040911",borderRadius:10,overflow:"hidden",minHeight:280}}>
        {loading&&<div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#040911",zIndex:10}}>
          <div style={{width:36,height:36,border:"3px solid #1e293b",borderTop:"3px solid "+mc,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
          <style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>
          <div style={{color:"#475569",fontSize:13,marginTop:12}}>Loading county map...</div>
        </div>}
        {err&&<div style={{padding:40,textAlign:"center",color:"#ef4444"}}>{err}</div>}
        <svg ref={svgRef} style={{display:"block",width:"100%"}} onClick={()=>setSelC(null)}/>
        {tip&&(
          <div style={{position:"absolute",left:Math.min(tip.x+14,300),top:tip.y-10,background:"#0c1222",border:"1px solid "+mc+"66",borderRadius:9,padding:"10px 14px",pointerEvents:"none",fontSize:12,zIndex:200,boxShadow:"0 8px 24px #00000080",minWidth:190}}>
            <div style={{fontWeight:700,color:"#f1f5f9",fontSize:14,marginBottom:2}}>{tip.cName} County</div>
            <div style={{color:"#64748b",fontSize:11,marginBottom:6}}>{SNAME[tip.st]||tip.st}  ·  FIPS {tip.f5}</div>
            {tip.val>0
              ?<div style={{color:mc,fontWeight:700,fontSize:15}}>
                {mode==="eligible"?fmt(tip.val)+" MA-eligible":fmt(tip.val)+" BOB members"}
                {mode==="eligible"&&!tip.hasCms&&<span style={{color:"#64748b",fontSize:10}}> (loading...)</span>}
               </div>
              :<div style={{color:"#334155",fontSize:11}}>No data  ·  click for details</div>}
            <div style={{color:"#60a5fa",fontSize:10,marginTop:4}}>Click for full county details</div>
          </div>
        )}
        <CPanel county={selC} mode={mode} onClose={()=>setSelC(null)}/>
      </div>
      <div style={{marginTop:8,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
        <BobBadge/><CmsBadge live={true}/>
      </div>
    </div>
  );
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
const USERS = [
  {email:"wmartinez@allcaremar.com",  pass:"Waldo637#26",      name:"Waldo Martinez",    agency:null,               type:"admin"},
  {email:"mrodriguez@allcaremar.com", pass:"Marcos772#26",     name:"Marcos Rodriguez",  agency:null,               type:"admin"},
  {email:"msanti@allcaremar.com",     pass:"Maria123#26",      name:"Maria Santiago",    agency:null,               type:"admin"},
  {email:"jcabreja@allcaremar.com",   pass:"Jesus388$26",      name:"Jesus Cabreja",     agency:null,               type:"admin"},
  {email:"anamichelle@allcaremar.com",pass:"AMCcare669#26",    name:"Ana Christopher",   agency:"AMC Care Group",   type:"director"},
  {email:"glendahealthagent@gmail.com",pass:"GWins983!26",     name:"Glenda Colon",      agency:"GW Ins Group",     type:"director"},
  {email:"julian_vega@allcaremar.com",pass:"JPMsol248#26",     name:"Julian Vega",       agency:"JPM Solutions",    type:"director"},
  {email:"rpinzon@allcaremar.com",    pass:"KMRAgrp161!26",    name:"Roland Pinzon",     agency:"KMRA Group",       type:"director"},
  {email:"amartell@allcaremar.com",   pass:"Martell826#26",    name:"Ana Martell",       agency:"Martell Multi",    type:"director"},
  {email:"pgalarza@allcaremar.com",   pass:"TopTier149%26",    name:"Priscilla Galarza", agency:"Top Tier Health",  type:"director"},
];

export default function Dashboard(){
  const [authUser,       setAuthUser]       = useState(null);
  const [loginEmail,     setLoginEmail]     = useState("");
  const [loginPass,      setLoginPass]      = useState("");
  const [loginError,     setLoginError]     = useState("");
  const [forgotMode,     setForgotMode]     = useState(false);
  const [forgotEmail,    setForgotEmail]    = useState("");
  const [forgotMsg,      setForgotMsg]      = useState("");

  const doForgot = () => {
    const u = USERS.find(x => x.email.toLowerCase() === forgotEmail.toLowerCase().trim());
    if (!u) { setForgotMsg("Email not found. Contact your administrator."); return; }
    setForgotMsg("Please contact wmartinez@allcaremar.com to reset your password.");
  };
  const doLogin = () => {
    const u = USERS.find(x => x.email.toLowerCase() === loginEmail.toLowerCase().trim());
    if (!u) { setLoginError("Invalid email or password."); return; }
    if (u.pass !== loginPass) { setLoginError("Invalid email or password."); return; }
    setAuthUser(u);
    if (u.type==="director") setSelAgency(u.agency);
  };
  const doLogout = () => {
    setAuthUser(null); setSelAgency(null); setSel([]);
    setLoginEmail(""); setLoginPass(""); setLoginError("");
  };
  const allAgencies = AGENCIES;
  const [selAgency, setSelAgency] = useState(null); // null = All Agencies

  // When agency selected, available states = that agency's states; else all
  const allSt = selAgency
    ? (AGENCY_DATA[selAgency] ? AGENCY_DATA[selAgency].states : Object.keys(BOB))
    : Object.keys(BOB).sort((a,b)=>BOB[b].m-BOB[a].m);

  const[sel,setSel]=useState([]);
  const[tab,setTab]=useState("bob");
  const[mode,setMode]=useState("bob");

  // Reset state filter when agency changes
  const handleAgencyChange = (agency) => {
    setSelAgency(agency);
    setSel([]); // reset state filter
  };

  const active = sel.length>0 ? sel : allSt;

  // Active dataset - either agency-specific or global
  const AD = selAgency && AGENCY_DATA[selAgency] ? AGENCY_DATA[selAgency] : null;
  const activeBOB      = AD ? AD.bobState         : BOB;
  const activeAPS      = AD ? AD.aps               : AGENTS_PER_STATE;
  const activePlans    = AD ? AD.plans             : null; // null = use PLANS_BY_STATE
  const activeMonthly  = AD ? AD.monthly           : null; // null = use MONTHLY_BY_STATE
  const activeAgents   = AD ? AD.agents            : AGENTS_TOTAL;

  const kpis=useMemo(()=>{
    // tm: sum across active states from BOB const (MA only by state).
    // BUT: when no filter is applied (all states, no agency), prefer the
    // RETENTION_DATA latest snapshot total which includes ALL products
    // (MA + MS + PDP). This keeps the KPI consistent with the Retention tab.
    const tmFromStates = active.reduce((a,s)=>a+(activeBOB[s]?activeBOB[s].m:0),0);
    let tm = tmFromStates;
    if (sel.length===0 && !selAgency && RETENTION_DATA && RETENTION_DATA.global && RETENTION_DATA.global.length>0){
      const lastGlobal = RETENTION_DATA.global[RETENTION_DATA.global.length-1];
      if (lastGlobal && lastGlobal.total) { tm = lastGlobal.total; }
    }
    const tl = active.reduce((sum,s)=>sum+(activeAPS[s]||0),0);
    const agSrc = activeAgents || AGENTS_TOTAL;
    const ta = (sel.length===0 && !selAgency)
      ? 129  // total unique agents across all 21 states
      : new Set(agSrc.filter(a=>a.ss.some(s=>active.includes(s))).map(a=>a.n)).size;
    const te = active.reduce((a,s)=>a+(ELIGIBLE_ST[s]||0),0);
    return{tm,ta,tl,te,pen:te>0?(tm/te*100).toFixed(2):"0"};
  },[active,sel,selAgency,activeBOB,activeAPS,activeAgents]);

  const bars=useMemo(()=>active.map(s=>({state:s,members:activeBOB[s]?activeBOB[s].m:0,agents:activeBOB[s]?activeBOB[s].a:0,elig:Math.round((ELIGIBLE_ST[s]||0)/1000)})).sort((a,b)=>b.members-a.members),[active,activeBOB]);

  // Dynamic enrollment periods filtered by active states
  const periodsData=useMemo(()=>{
    const MONTH_KEYS=[
      {key:"2026-01",label:"Jan '26",t:"AEP"},
      {key:"2026-02",label:"Feb '26",t:"SEP"},
      {key:"2026-03",label:"Mar '26",t:"SEP"},
      {key:"2026-04",label:"Apr '26",t:"SEP"},
      {key:"2026-05",label:"May '26",t:"SEP"},
      {key:"2026-06",label:"Jun '26",t:"SEP"},
    ];
    const mSrc2=activeMonthly||MONTHLY_BY_STATE;
    return MONTH_KEYS.map(mo=>({
      p:mo.label,
      m:active.reduce((sum,s)=>sum+((mSrc2[s]&&mSrc2[s][mo.key])||0),0),
      t:mo.t
    })).filter(d=>d.m>0);
  },[active]);

  // Dynamic top plans filtered by active states - aggregate across states
  const plansData=useMemo(()=>{
    const planMap={};
    const plSrc=activePlans||PLANS_BY_STATE;
    active.forEach(s=>{
      (plSrc[s]||[]).forEach(({p,m})=>{
        planMap[p]=(planMap[p]||0)+m;
      });
    });
    return Object.entries(planMap)
      .map(([p,m])=>({p,m}))
      .sort((a,b)=>b.m-a.m)
      .slice(0,8);
  },[active]);

  // ── CMS data at Dashboard level for Opportunity tab ──────────────────────────
  const [dashCms, setDashCms] = useState({});
  const [dashCmsLoaded, setDashCmsLoaded] = useState(new Set());
  const [dashCmsLoading, setDashCmsLoading] = useState(false);

  // Auto-fetch CMS for active states when on opportunity tab
  useEffect(()=>{
    if(tab !== "opportunity") return;
    const toFetch = active.filter(s => !dashCmsLoaded.has(s));
    if(!toFetch.length) return;
    setDashCmsLoading(true);
    Promise.all(toFetch.map(st => {
      const url2025 = CMS_URL+"?filter[BENE_GEO_LVL]=State&filter[BENE_STATE_ABRVTN]="+st+"&filter[YEAR]=2025&filter[MONTH]=Year&size=5";
      const url2024 = CMS_URL+"?filter[BENE_GEO_LVL]=State&filter[BENE_STATE_ABRVTN]="+st+"&filter[YEAR]=2024&filter[MONTH]=Year&size=5";
      return fetch(url2025).then(r=>r.json()).then(data=>{
        if(Array.isArray(data)&&data.length>0) return {st,data,year:2025};
        return fetch(url2024).then(r=>r.json()).then(data=>({st,data,year:2024}));
      }).catch(()=>({st,data:[],year:2024}));
    })).then(results => {
      const nd = {};
      results.forEach(({st,data})=>{
        if(!Array.isArray(data)) return;
        const row = data.find(r=>r.BENE_GEO_LVL==="State"||r.BENE_STATE_ABRVTN===st);
        if(row){
          const eli = parseInt(row.A_B_TOT_BENES)||0;
          const ma  = parseInt(row.MA_AND_OTH_BENES)||0;
          nd[st] = {
            eligible: eli,
            maEnrolled: ma,
            ffsGap: Math.max(0, eli-ma),
            penetration: eli>0 ? (ma/eli*100).toFixed(1) : "0",
            isLive: true,
            year: results.find(r=>r.st===st).year||2024||2024
          };
        }
      });
      setDashCms(prev => Object.assign({},prev,nd));
      setDashCmsLoaded(prev => new Set([...prev,...toFetch]));
      setDashCmsLoading(false);
    });
  },[tab, active]);

  // Opportunity data - live CMS if available, BOB estimates as fallback
  const oppData = useMemo(()=>{
    return active.map(s => {
      const cms  = dashCms[s];
      const bobM = BOB[s] ? BOB[s].m : 0;
      const eli  = cms ? cms.eligible  : (ELIGIBLE_ST[s]||0);
      const ma   = cms ? cms.maEnrolled: Math.round(eli*0.55);
      const ffs  = cms ? cms.ffsGap    : Math.max(0, eli-ma);
      const pen  = cms ? parseFloat(cms.penetration) : (eli>0?+(bobM/eli*100).toFixed(1):0);
      return {
        state: s,
        bobM,
        eligible: eli,
        maEnrolled: ma,
        ffsGap: ffs,
        penetration: pen,
        potential: Math.round(ffs * 0.03),
        isLive: !!cms,
        elig000: Math.round(eli/1000),
      };
    }).sort((a,b)=>b.ffsGap-a.ffsGap);
  },[active, dashCms]);

  // === RETENTION DATA processing - respects filters ===
  const retentionData = useMemo(function(){
    // selAgency ya es el short name (e.g. "AllCare Mar") que coincide con RETENTION_DATA.byAgency
    var selAgencyShort = selAgency || null;
    var stateFilter = sel.length > 0 ? sel : null;

    // Decidir que dataset usar segun filtros
    var rows;
    if (selAgencyShort && !stateFilter) {
      // Solo filtro agencia - usar byAgency
      rows = RETENTION_DATA.byAgency.filter(function(r){ return r.agency === selAgencyShort; });
    } else if (stateFilter && !selAgencyShort) {
      // Solo filtro estado - agregar byState para los estados seleccionados
      var bySnap = {};
      RETENTION_DATA.byState.forEach(function(r){
        if (stateFilter.indexOf(r.state) === -1) return;
        if (!bySnap[r.snap]) bySnap[r.snap] = {snap:r.snap, total:0, retained:0, "new":0, winback:0, churned:0, prev:0};
        bySnap[r.snap].total += r.total;
        bySnap[r.snap].retained += r.retained;
        bySnap[r.snap]["new"] += r["new"];
        bySnap[r.snap].winback += r.winback;
        bySnap[r.snap].churned += r.churned;
        // retRate requires prev - compute later
      });
      rows = RETENTION_DATA.snapshots.map(function(snap){
        var d = bySnap[snap] || {snap:snap, total:0, retained:0, "new":0, winback:0, churned:0};
        var denom = d.retained + d.churned;
        d.retRate = denom > 0 ? +((d.retained / denom) * 100).toFixed(2) : null;
        return d;
      });
    } else if (selAgencyShort && stateFilter) {
      // Ambos filtros - no tenemos precalculo agency+state, usar solo agencia
      rows = RETENTION_DATA.byAgency.filter(function(r){ return r.agency === selAgencyShort; });
    } else {
      // Sin filtros - global
      rows = RETENTION_DATA.global;
    }

    // Ordenar por snap
    rows = rows.slice().sort(function(a,b){ return a.snap < b.snap ? -1 : 1; });

    // KPIs agregados del ultimo periodo valido (excluir el primer snap que no tiene comparacion)
    var validRows = rows.filter(function(r){ return r.retRate !== null && r.retRate !== undefined; });
    var lastRow = validRows.length > 0 ? validRows[validRows.length - 1] : null;
    var avgRet = validRows.length > 0 ? validRows.reduce(function(a,r){ return a + r.retRate; }, 0) / validRows.length : 0;
    var totalChurned = rows.reduce(function(a,r){ return a + (r.churned || 0); }, 0);
    var totalWinback = rows.reduce(function(a,r){ return a + (r.winback || 0); }, 0);
    var totalNew = rows.reduce(function(a,r){ return a + (r["new"] || 0); }, 0);
    var currentActive = rows.length > 0 ? rows[rows.length - 1].total : 0;

    // Tenure data
    var tenureRows;
    if (selAgencyShort) {
      tenureRows = RETENTION_DATA.tenureByAgency.filter(function(r){ return r.agency === selAgencyShort; });
    } else if (stateFilter) {
      var tenMap = {};
      RETENTION_DATA.tenureByState.forEach(function(r){
        if (stateFilter.indexOf(r.state) === -1) return;
        tenMap[r.bucket] = (tenMap[r.bucket] || 0) + r.count;
      });
      tenureRows = Object.keys(tenMap).map(function(b){ return {bucket:b, count:tenMap[b]}; });
    } else {
      tenureRows = Object.keys(RETENTION_DATA.tenureGlobal).map(function(b){
        return {bucket:b, count:RETENTION_DATA.tenureGlobal[b]};
      });
    }
    var bucketOrder = ["0-3 mo","3-6 mo","6-12 mo","1-2 yr","2-3 yr","3+ yr","Unknown"];
    tenureRows = bucketOrder.map(function(b){
      var found = tenureRows.filter(function(r){ return r.bucket === b; });
      var cnt = found.reduce(function(a,r){ return a + r.count; }, 0);
      return {bucket:b, count:cnt};
    }).filter(function(r){ return r.count > 0; });

    // Por agencia ranking (solo cuando no hay agencia seleccionada)
    var agencyRanking = null;
    if (!selAgencyShort) {
      var ag = {};
      RETENTION_DATA.byAgency.forEach(function(r){
        if (r.retRate === null || r.retRate === undefined) return;
        if (!ag[r.agency]) ag[r.agency] = {agency:r.agency, totalRet:0, count:0, members:0, churned:0, winback:0};
        ag[r.agency].totalRet += r.retRate;
        ag[r.agency].count += 1;
        ag[r.agency].churned += r.churned;
        ag[r.agency].winback += r.winback;
      });
      // members: usar ultimo snapshot
      var lastSnap = RETENTION_DATA.snapshots[RETENTION_DATA.snapshots.length - 1];
      RETENTION_DATA.byAgency.forEach(function(r){
        if (r.snap === lastSnap && ag[r.agency]) ag[r.agency].members = r.total;
      });
      agencyRanking = Object.keys(ag).map(function(k){
        var a = ag[k];
        return {agency:k, avgRetRate:+(a.totalRet/a.count).toFixed(2), members:a.members, churned:a.churned, winback:a.winback};
      }).sort(function(a,b){ return b.members - a.members; });
    }

    return {
      rows: rows,
      avgRet: +avgRet.toFixed(2),
      lastRet: lastRow ? lastRow.retRate : 0,
      totalChurned: totalChurned,
      totalWinback: totalWinback,
      totalNew: totalNew,
      currentActive: currentActive,
      tenureRows: tenureRows,
      agencyRanking: agencyRanking
    };
  }, [selAgency, sel]);


  const TABS=[["bob","📋 Book of Business"],["map","🗺 County Map"],["zip","📍 Zip Heatmap"],["agents","🏆 Top Agents"],["opportunity","💡 Opportunity"],["retention","🔄 Retention"],["actionplan","🎯 Action Plan"]];

  if (!authUser) return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#020817,#0a1628)",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:16,padding:"40px 44px",width:"100%",maxWidth:420}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <img src={LOGO} alt="AllCare Mar" style={{height:48,background:"#fff",borderRadius:8,padding:"4px 12px",objectFit:"contain"}}/>
          <p style={{color:"#475569",fontSize:12,margin:"8px 0 0"}}>Agency Performance Portal</p>
        </div>
        <h2 style={{margin:"0 0 20px",color:"#f1f5f9",fontSize:19,fontWeight:700,textAlign:"center"}}>Sign In</h2>
        <div style={{marginBottom:12}}>
          <div style={{color:"#94a3b8",fontSize:11,textTransform:"uppercase",marginBottom:5}}>Email</div>
          <input type="email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="you@allcaremar.com" style={{width:"100%",background:"#020817",border:"1px solid #1e293b",borderRadius:7,padding:"10px 13px",color:"#f1f5f9",fontSize:14,outline:"none",boxSizing:"border-box"}}/>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{color:"#94a3b8",fontSize:11,textTransform:"uppercase",marginBottom:5}}>Password</div>
          <input type="password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="Password" style={{width:"100%",background:"#020817",border:"1px solid #1e293b",borderRadius:7,padding:"10px 13px",color:"#f1f5f9",fontSize:14,outline:"none",boxSizing:"border-box"}}/>
        </div>
        {loginError&&<div style={{background:"#450a0a",borderRadius:7,padding:"9px 13px",color:"#fca5a5",fontSize:13,marginBottom:14}}>{loginError}</div>}
        <button onClick={doLogin} style={{width:"100%",background:UHC_BLUE,border:"none",borderRadius:7,padding:"12px",color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer"}}>Sign In</button>
        {!forgotMode&&<button onClick={()=>{setForgotMode(true);setForgotMsg("");}} style={{width:"100%",background:"transparent",border:"none",color:"#475569",fontSize:12,cursor:"pointer",marginTop:10,textDecoration:"underline"}}>Forgot Password?</button>}
        {forgotMode&&(<div style={{marginTop:16,borderTop:"1px solid #1e293b",paddingTop:16}}>
          <div style={{color:"#94a3b8",fontSize:12,marginBottom:8,fontWeight:600}}>Reset Password</div>
          <input type="email" value={forgotEmail} onChange={e=>setForgotEmail(e.target.value)} placeholder="Enter your email" style={{width:"100%",background:"#020817",border:"1px solid #1e293b",borderRadius:7,padding:"10px 13px",color:"#f1f5f9",fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:8}}/>
          {forgotMsg&&<div style={{padding:"9px 13px",borderRadius:7,fontSize:12,marginBottom:8,background:forgotMsg.includes("reset")?"#052e16":"#450a0a",color:forgotMsg.includes("reset")?"#4ade80":"#fca5a5"}}>{forgotMsg}</div>}
          <div style={{display:"flex",gap:8}}>
            <button onClick={doForgot} style={{flex:1,background:UHC_GOLD,border:"none",borderRadius:7,padding:"10px",color:UHC_BLUE,fontSize:13,fontWeight:700,cursor:"pointer"}}>Reset</button>
            <button onClick={()=>{setForgotMode(false);setForgotMsg("");setForgotEmail("");}} style={{flex:1,background:"#1e293b",border:"none",borderRadius:7,padding:"10px",color:"#94a3b8",fontSize:13,cursor:"pointer"}}>Cancel</button>
          </div>
        </div>)}
        <p style={{textAlign:"center",color:"#334155",fontSize:11,marginTop:16}}>ACM Agency Portal</p>
      </div>
    </div>
  );


  const user = authUser;

  return(
    <div style={{background:"#020817",minHeight:"100vh",fontFamily:"'DM Sans',sans-serif",color:"#f1f5f9"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet"/>
      <style>{".recharts-legend-item-text{color:#f1f5f9!important} .recharts-legend-item text{fill:#f1f5f9!important}"}</style>

      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,"+UHC_BLUE+",#001a5e)",padding:"14px 24px 14px 14px",borderBottom:"2px solid "+UHC_GOLD}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:18}}>
            <img src={LOGO} alt="AllCare Mar" style={{height:60,width:"auto",objectFit:"contain",background:"#ffffff",borderRadius:8,padding:"4px 10px"}}/>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{background:UHC_GOLD,borderRadius:6,padding:"3px 10px",fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,color:UHC_BLUE,fontSize:12}}>UHC  ·  IMO Partner</div>
                <h1 style={{margin:0,fontSize:17,fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,color:"#fff"}}>Agency Growth Dashboard</h1>
              </div>
              <p style={{margin:"3px 0 0",color:"#93c5fd",fontSize:11}}>State Director Presentation  ·  Medicare Advantage  ·  BOB as of 12-15-2026</p>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
            {user&&user.type==="admin"&&<AgencyFilter agencies={allAgencies} selected={selAgency} onChange={handleAgencyChange}/>}
            <StateSel states={allSt} sel={sel} onChange={setSel}/>
            <div style={{display:"flex",alignItems:"center",gap:8,background:"#0f172a",border:"1px solid #1e293b",borderRadius:8,padding:"6px 12px"}}>
              <div>
                <div style={{color:"#f1f5f9",fontSize:12,fontWeight:600}}>{user&&user.name}</div>
                <div style={{color:"#475569",fontSize:10}}>{user&&user.type==="admin"?"Admin":"Director"}{user&&user.agency?"  ·  "+user.agency:""}</div>
              </div>
              <button onClick={doLogout} style={{background:"#1e293b",border:"none",borderRadius:6,color:"#94a3b8",cursor:"pointer",padding:"5px 10px",fontSize:11,marginLeft:4}}>Sign Out</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{padding:"18px 24px"}}>
        <div style={{marginBottom:8,color:"#334155",fontSize:11}}>
          💡 Tap <span style={{color:ENROLL,fontWeight:700}}>BOB Members</span> or <span style={{color:ELIGIBLE,fontWeight:700}}>CMS Eligible</span> cards to view on the county map  ·  Auto-zooms to selected states  ·  Click any county for details
        </div>

        {/* KPIs */}
        <div style={{display:"flex",gap:11,flexWrap:"wrap",marginBottom:18}}>
          <KpiCard label="Active BOB Members" value={kpis.tm.toLocaleString()} sub="Real UHC Book of Business  ·  776 counties" accent="#a78bfa" icon="👥" clickable active={mode==="bob"&&tab==="map"} onClick={()=>{setMode("bob");setTab("map");}}/>
          <KpiCard label="Licensed Agents"
            value={kpis.ta}
            sub={
              sel.length===1
                ? kpis.tl+" licenses  ·  "+(SNAME[sel[0]]||sel[0])
                : kpis.tl+" total licenses  ·  "+active.length+" states"
            }
            accent="#0ea5e9" icon="🤝"/>
          <KpiCard label="MA-Eligible (CMS)" value={fmt(kpis.te)} sub="Source: CMS Enrollment 2024" accent={ELIGIBLE} icon="🏥" clickable active={mode==="eligible"&&tab==="map"} onClick={()=>{setMode("eligible");setTab("map");}}/>
          <KpiCard label="States" value={Object.keys(BOB).length} sub="National footprint" accent={UHC_GOLD} icon="🗺"/>
          <KpiCard label="Market Penetration" value={kpis.pen+"%"} sub="BOB members vs CMS eligible" accent="#f97316" icon="🎯"/>
        </div>

        {/* TABS */}
        <div style={{display:"flex",marginBottom:18,borderBottom:"1px solid #1e293b",overflowX:"auto"}}>
          {TABS.map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} style={{background:"none",border:"none",cursor:"pointer",color:tab===id?UHC_GOLD:"#475569",fontSize:13,fontWeight:tab===id?700:400,padding:"10px 18px",whiteSpace:"nowrap",borderBottom:tab===id?"2px solid "+UHC_GOLD:"2px solid transparent",transition:"all 0.2s"}}>{label}</button>
          ))}
        </div>

        {/* BOB TAB */}
        {tab==="bob"&&(
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
              {bars.slice(0,10).map((s,i)=>{
                const pen=(s.members/(ELIGIBLE_ST[s.state]||1)*100).toFixed(2);
                const stCo=Object.values(FIPS_BOB).filter(d=>d.s===s.state);


                return(
                  <div key={s.state} style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid "+CLRS[i%CLRS.length]+"33"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                      <div>
                        <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:18,color:"#f1f5f9"}}>{s.state}</div>
                        <div style={{color:"#475569",fontSize:11}}>{SNAME[s.state]}</div>
                      </div>
                      <div style={{background:CLRS[i%CLRS.length]+"22",borderRadius:5,padding:"2px 7px",color:CLRS[i%CLRS.length],fontWeight:700,fontSize:11}}>{pen}%</div>
                    </div>
                    {[["👥 BOB Members",fmt(s.members),"#a78bfa"],["🏛 Counties w/ BOB",stCo.length,"#0ea5e9"],["🤝 Agents",s.agents,"#10b981"],["🏥 CMS Eligible",fmt(ELIGIBLE_ST[s.state]||0),ELIGIBLE]].map(([l,v,c])=>(
                      <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                        <span style={{color:"#475569",fontSize:11}}>{l}</span>
                        <span style={{color:c,fontWeight:700,fontSize:13}}>{v}</span>
                      </div>
                    ))}
                    <div style={{marginTop:8,background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}>
                      <div style={{width:Math.min(parseFloat(pen)*10,100)+"%",background:"linear-gradient(90deg,"+CLRS[i%CLRS.length]+","+UHC_GOLD+")",height:"100%",borderRadius:4}}/>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MONTHLY GROWTH CHART */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid "+UHC_GOLD+"44"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:8}}>
                <div>
                  <h3 style={{margin:0,fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>📈 Enrollment Growth - 2026</h3>
                  <p style={{margin:"3px 0 0",color:"#475569",fontSize:11}}>New enrollments per month + running total  ·  AEP vs SEP</p>
                </div>
                <div style={{display:"flex",gap:16,alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:12,height:12,background:UHC_GOLD,borderRadius:2}}/><span style={{color:"#94a3b8",fontSize:11}}>AEP (Jan)</span></div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:12,height:12,background:"#3b82f6",borderRadius:2}}/><span style={{color:"#94a3b8",fontSize:11}}>SEP</span></div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:28,height:3,background:ELIGIBLE,borderRadius:2}}/><span style={{color:"#94a3b8",fontSize:11}}>Cumulative</span></div>
                </div>
              </div>
              {(()=>{
                // Full history - all months from CHART_MONTHS
                let cumulative=0;
                const chartData=CHART_MONTHS.map(mo=>{
                  const mSrc=activeMonthly||MONTHLY_BY_STATE;
                  const newM=active.reduce((sum,s)=>sum+(mSrc[s]&&mSrc[s][mo.key]?mSrc[s][mo.key]:0),0);
                  cumulative+=newM;
                  return{month:mo.label,new:newM,cum:cumulative,type:mo.type};
                }).filter(d=>d.new>0);
                const totalAEP=chartData.filter(d=>d.type==="AEP").reduce((sum,d)=>sum+d.new,0);
                const totalSEP=chartData.filter(d=>d.type==="SEP").reduce((sum,d)=>sum+d.new,0);
                const totalAll=totalAEP+totalSEP;
                return(<>
                  <ResponsiveContainer width="100%" height={300}>
                    <ComposedChart data={chartData} margin={{top:5,right:30,left:0,bottom:5}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                      <XAxis dataKey="month" tick={{fill:"#94a3b8",fontSize:11}} axisLine={{stroke:"#1e293b"}}/>
                      <YAxis yAxisId="left" tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}} tickFormatter={fmt}/>
                      <YAxis yAxisId="right" orientation="right" tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}} tickFormatter={fmt}/>
                      <Tooltip
                        contentStyle={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8}}
                        labelStyle={{color:UHC_GOLD,fontWeight:700}}
                        formatter={(v,n)=>n==="cum"?[v.toLocaleString(),"Cumulative Total"]:[v.toLocaleString(),"New Enrollments"]}
                      />
                      <Bar yAxisId="left" dataKey="new" name="new" radius={[4,4,0,0]}>
                        {chartData.map((e,i)=>(<Cell key={i} fill={e.type==="AEP"?UHC_GOLD:"#3b82f6"}/>))}
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="cum" name="cum" stroke={ELIGIBLE} strokeWidth={2.5} dot={{fill:ELIGIBLE,r:4}} activeDot={{r:6}}/>
                    </ComposedChart>
                  </ResponsiveContainer>
                  <div style={{display:"flex",gap:24,marginTop:10,flexWrap:"wrap"}}>
                    {[[totalAEP.toLocaleString(),"AEP Jan 2026","#f59e0b"],[totalSEP.toLocaleString(),"SEP (Feb-Jun)","#3b82f6"],[totalAll.toLocaleString(),"Total Members","#a78bfa"]].map(([v,l,c])=>(
                      <div key={l} style={{display:"flex",flexDirection:"column",gap:2}}>
                        <span style={{color:c,fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:18}}>{v}</span>
                        <span style={{color:"#475569",fontSize:10}}>{l}</span>
                      </div>
                    ))}
                  </div>
                </>);
              })()}
            </div>
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                <h3 style={{margin:0,fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:14}}>📊 Active Members by State - Real BOB Data</h3>
                <BobBadge/>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={bars}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                  <XAxis dataKey="state" tick={{fill:"#94a3b8",fontSize:11}} axisLine={{stroke:"#1e293b"}}/>
                  <YAxis tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                  <Tooltip contentStyle={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8}} labelStyle={{color:UHC_GOLD}} formatter={(v,n)=>[v.toLocaleString(),n]}/>
                  <Legend wrapperStyle={{fontSize:11}} itemStyle={{color:"#f1f5f9"}}/>
                  <Bar dataKey="members" fill="#8b5cf6" radius={[4,4,0,0]} name="BOB Members"/>
                  <Bar dataKey="agents" fill={UHC_GOLD} radius={[4,4,0,0]} name="Agents"/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b",flex:"1 1 280px"}}>
                <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:14}}>📅 Enrollment by Period</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={periodsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                    <XAxis dataKey="p" tick={{fill:"#64748b",fontSize:9}} axisLine={{stroke:"#1e293b"}}/>
                    <YAxis tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                    <Tooltip contentStyle={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8}} formatter={(v)=>[v.toLocaleString(),"Members"]}/>
                    <Bar dataKey="m" radius={[4,4,0,0]} name="Members">
                      {periodsData.map((e,i)=>(<Cell key={i} fill={e.t==="AEP"?UHC_GOLD:UHC_BLUE}/>))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div style={{display:"flex",gap:10,fontSize:11,color:"#64748b",marginTop:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:10,height:10,background:UHC_GOLD,borderRadius:2}}/> AEP 2025-26</div>
                  <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:10,height:10,background:UHC_BLUE,borderRadius:2}}/> SEP</div>
                </div>
              </div>
              <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b",flex:"1 1 280px"}}>
                <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:14}}>🏆 Top Plans by Members</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={plansData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false}/>
                    <XAxis type="number" tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                    <YAxis dataKey="p" type="category" tick={{fill:"#94a3b8",fontSize:8}} width={130} axisLine={{stroke:"#1e293b"}}/>
                    <Tooltip contentStyle={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8}} formatter={(v)=>[v.toLocaleString(),"Members"]}/>
                    <Bar dataKey="m" fill={ELIGIBLE} radius={[0,4,4,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* MAP TAB */}
        {tab==="map"&&(
          <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:10,marginBottom:12}}>
              <div>
                <h3 style={{margin:"0 0 3px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>🗺 Interactive County Map - Real BOB Data</h3>
                <p style={{margin:0,color:"#475569",fontSize:12}}>776 counties colored by real BOB members  ·  Select 1-3 states to see county names  ·  Click any county for details</p>
              </div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}><BobBadge/><CmsBadge live={true}/></div>
            </div>
            <CountyMap selStates={active} mode={mode} setMode={setMode}/>
          </div>
        )}


        {/* ZIP HEATMAP TAB */}
        {tab==="zip"&&(
          <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:4}}>
              <h3 style={{margin:0,fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>📍 Zip Code Heatmap - Real BOB Data  ·  4,240 zip codes</h3>
              <BobBadge/>
            </div>
            <p style={{color:"#475569",fontSize:12,marginBottom:12}}>Top 20 zip codes per state  ·  Each zip shows its county  ·  Source: ACM_BOB_12-15-2026.xlsx</p>
            <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
              {[["#1e40af","Low"],["#0ea5e9","Medium"],["#d97706","High"],["#ea580c","Very High"],["#b91c1c","Maximum"]].map(([c,l])=>(
                <div key={l} style={{display:"flex",alignItems:"center",gap:4}}>
                  <div style={{width:12,height:12,background:c,borderRadius:3}}/>
                  <span style={{color:"#64748b",fontSize:10}}>{l}</span>
                </div>
              ))}
            </div>
            {active.filter(st=>BOB_ZIP[st]).map(state=>{
              const zips=BOB_ZIP[state]||[];
              const maxM=Math.max(...zips.map(z=>z.m),1);
              return(
                <div key={state} style={{marginBottom:20}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <div style={{background:UHC_BLUE,borderRadius:5,padding:"2px 9px",fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,color:"#fff",fontSize:12}}>{state}</div>
                    <span style={{color:"#64748b",fontSize:11}}>
                      <strong style={{color:"#a78bfa"}}>{fmt(BOB[state]?BOB[state].m:0)} BOB members</strong>
                      {"  ·  "}{BOB[state]?BOB[state].a:0} agents
                      {"  ·  "}<span style={{color:ELIGIBLE}}>{fmt(ELIGIBLE_ST[state]||0)} CMS eligible</span>
                    </span>
                  </div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                    {zips.map(z=>(
                      <div key={z.zip}
                        style={{background:heat(z.m/maxM),borderRadius:8,padding:"8px 12px",minWidth:110,transition:"transform 0.15s",cursor:"default"}}
                        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.07)"}
                        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
                      >
                        <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,color:"#fff",fontSize:13}}>{z.zip}</div>
                        <div style={{color:"rgba(255,255,255,0.9)",fontSize:10,fontWeight:600}}>{z.city}</div>
                        <div style={{color:"rgba(255,255,255,0.6)",fontSize:9,marginBottom:3}}>{z.county} County</div>
                        <div style={{color:"#fff",fontSize:16,fontWeight:700}}>{z.m}</div>
                        <div style={{color:"rgba(255,255,255,0.6)",fontSize:9}}>members</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* AGENTS TAB */}
        {tab==="agents"&&(()=>{
          // When states filtered: re-sum each agent's members for selected states only
          const filteredAgents = (() => {
            const agSrc = activeAgents || AGENTS_TOTAL;
            // No state filter: just take top 15 from agency-filtered source
            if(sel.length === 0) {
              return agSrc.slice().sort((a,b) => b.m-a.m).slice(0,15);
            }
            // With state filter: re-sum each agent's members for selected states only
            return agSrc
              .map(a => {
                const stateM = sel.reduce((sum,s) => sum + (a.bs[s]||0), 0);
                return {...a, m: stateM, filtStates: sel.filter(s => a.bs[s]>0)};
              })
              .filter(a => a.m > 0)
              .sort((a,b) => b.m-a.m)
              .slice(0,15);
          })();
          const stateAgentCount = active.map(s=>({
            state:s,
            count: (activeAgents||AGENTS_TOTAL).filter(a=>a.ss.includes(s)).length,
            top: (activeAgents||AGENTS_TOTAL).filter(a=>a.bs[s]>0).map(a=>({...a,m:a.bs[s]})).sort((a,b)=>b.m-a.m)[0]
          }));
          return(
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
                <h3 style={{margin:0,fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>🏆 Top Agents by BOB Members</h3>
                <BobBadge/>
              </div>
              <p style={{color:"#475569",fontSize:12,margin:"0 0 14px"}}>
                Showing top {filteredAgents.length} agents  ·  {selAgency?selAgency:"All Agencies"}  ·  {sel.length===0?"All states":sel.join(", ")}  ·  {filteredAgents.length} of {(activeAgents||AGENTS_TOTAL).filter(a=>a.ss.some(s=>active.includes(s))).length} total
              </p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:10}}>
                {filteredAgents.map((a,i)=>(
                  <div key={i} style={{background:"#070d1a",borderRadius:10,padding:"12px 16px",border:"1px solid "+CLRS[i%CLRS.length]+"22",display:"flex",alignItems:"center",gap:12}}>
                    <div style={{width:38,height:38,borderRadius:"50%",background:CLRS[i%CLRS.length]+"22",border:"2px solid "+CLRS[i%CLRS.length]+"66",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,color:CLRS[i%CLRS.length],fontSize:14,flexShrink:0}}>{i+1}</div>
                    <div style={{flex:1}}>
                      <div style={{color:"#f1f5f9",fontWeight:700,fontSize:13,lineHeight:1.2}}>{a.n}</div>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginTop:3}}>
                        <span style={{background:CLRS[i%CLRS.length]+"33",borderRadius:4,padding:"1px 6px",color:CLRS[i%CLRS.length],fontSize:10,fontWeight:700}}>{a.s}</span>
                        <span style={{color:"#475569",fontSize:10}}>{SNAME[a.s]||a.s}</span>
                      </div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{color:CLRS[i%CLRS.length],fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:20}}>{fmt(a.m)}</div>
                      <div style={{color:"#334155",fontSize:10}}>members</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Per-state agent summary */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <h3 style={{margin:"0 0 14px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:14}}>📍 Agent Summary by State</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10}}>
                {stateAgentCount.filter(s=>s.count>0).map((s,i)=>(
                  <div key={s.state} style={{background:"#070d1a",borderRadius:10,padding:"12px 14px",border:"1px solid "+CLRS[i%CLRS.length]+"22"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                      <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:16,color:"#f1f5f9"}}>{s.state}</div>
                      <div style={{background:CLRS[i%CLRS.length]+"22",borderRadius:5,padding:"2px 7px",color:CLRS[i%CLRS.length],fontWeight:700,fontSize:11}}>{s.count} agents</div>
                    </div>
                    <div style={{color:"#475569",fontSize:10,marginBottom:4}}>Top agent:</div>
                    <div style={{color:"#f1f5f9",fontSize:12,fontWeight:600,lineHeight:1.2}}>{s.top?s.top.n:"-"}</div>
                    <div style={{color:CLRS[i%CLRS.length],fontWeight:700,fontSize:15,marginTop:4}}>{s.top?fmt(s.top.m):"0"} <span style={{color:"#334155",fontSize:10,fontWeight:400}}>members</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          );
        })()}

        {/* OPPORTUNITY TAB */}
        {tab==="opportunity"&&(
          <div style={{display:"flex",flexDirection:"column",gap:16}}>

            {/* Live CMS loading status */}
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              {dashCmsLoading
                ? <span style={{color:ELIGIBLE,fontSize:12}}>⏳ Loading live CMS data for {active.length} states...</span>
                : dashCmsLoaded.size>0
                  ? <span style={{color:"#4ade80",fontSize:12}}>🟢 Live CMS data loaded for {dashCmsLoaded.size} states</span>
                  : <span style={{color:"#475569",fontSize:12}}>Loading CMS data...</span>
              }
              <span style={{color:"#334155",fontSize:11}}>Source: CMS Medicare Monthly Enrollment API  ·  2024</span>
            </div>

            {/* State opportunity cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10}}>
              {oppData.map((d,i)=>(
                <div key={d.state} style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid "+(d.isLive?"#16a34a44":"#1e293b")}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                    <div>
                      <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:17,color:"#f1f5f9"}}>{d.state}</div>
                      <div style={{color:"#475569",fontSize:10}}>{SNAME[d.state]||d.state}</div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                      <div style={{background:d.isLive?"#052e16":"#1e293b",borderRadius:4,padding:"2px 6px",fontSize:9,color:d.isLive?"#4ade80":"#475569"}}>{d.isLive?"🟢 LIVE CMS "+(d.year||2024):"📊 BOB Est."}</div>
                      <div style={{background:"#1e293b",borderRadius:4,padding:"2px 6px",fontSize:10,color:"#f97316",fontWeight:700}}>{d.penetration}% pen.</div>
                    </div>
                  </div>
                  {[
                    ["👥 BOB Members",   d.bobM.toLocaleString(),         "#a78bfa"],
                    ["🏥 MA-Eligible",   fmt(d.eligible),                  ELIGIBLE],
                    ["✅ In MA",          fmt(d.maEnrolled),               "#0ea5e9"],
                    ["⚠ In FFS",        fmt(d.ffsGap),                   "#f97316"],
                    ["💡 Potential (+3%)",fmt(d.potential),                UHC_GOLD],
                  ].map(([l,v,c])=>(
                    <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{color:"#475569",fontSize:10}}>{l}</span>
                      <span style={{color:c,fontWeight:700,fontSize:12}}>{v}</span>
                    </div>
                  ))}
                  <div style={{marginTop:8,background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}>
                    <div style={{width:Math.min(d.penetration,100)+"%",background:"linear-gradient(90deg,"+UHC_BLUE+","+UHC_GOLD+")",height:"100%",borderRadius:4}}/>
                  </div>
                </div>
              ))}
            </div>

            {/* Market Gap bar chart - uses live CMS eligible */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:6}}>
                <h3 style={{margin:0,fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>💡 Market Gap - BOB Members vs MA-Eligible (CMS Live)</h3>
                <div style={{display:"flex",gap:6}}><BobBadge/><CmsBadge live={dashCmsLoaded.size>0}/></div>
              </div>
              <p style={{color:"#475569",fontSize:12,margin:"0 0 12px"}}>
                FFS beneficiaries not yet in MA = direct opportunity. Sorted by largest gap. 3% conversion rate = realistic near-term target.
              </p>
              <ResponsiveContainer width="100%" height={Math.max(oppData.length*38,200)}>
                <BarChart data={oppData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false}/>
                  <XAxis type="number" tick={{fill:"#64748b",fontSize:10}} axisLine={{stroke:"#1e293b"}} tickFormatter={fmt}/>
                  <YAxis dataKey="state" type="category" tick={{fill:"#94a3b8",fontSize:12,fontWeight:700}} axisLine={{stroke:"#1e293b"}} width={36}/>
                  <Tooltip
                    contentStyle={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:8}}
                    labelStyle={{color:UHC_GOLD}}
                    formatter={(v,n)=>{
                      if(n==="ffsGap") return [v.toLocaleString(),"In FFS (not in MA)"];
                      if(n==="bobM")   return [v.toLocaleString(),"BOB Members"];
                      if(n==="potential") return [v.toLocaleString(),"Potential Enrollments (+3%)"];
                      return [v,n];
                    }}
                  />
                  <Legend wrapperStyle={{fontSize:11}} itemStyle={{color:"#f1f5f9"}}/>
                  <Bar dataKey="bobM"    fill="#8b5cf6"          radius={[0,4,4,0]} name="bobM"/>
                  <Bar dataKey="ffsGap"  fill={ELIGIBLE+"55"}    radius={[0,4,4,0]} name="ffsGap" stroke={ELIGIBLE} strokeWidth={1}/>
                  <Bar dataKey="potential" fill={UHC_GOLD+"88"}  radius={[0,4,4,0]} name="potential" stroke={UHC_GOLD} strokeWidth={1}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Director message */}
            <div style={{background:"#0c1a0c",border:"1px solid #16a34a44",borderRadius:10,padding:16}}>
              <p style={{margin:0,color:"#86efac",fontSize:13,lineHeight:1.8}}>
                🚀 <strong>Message to State Director:</strong> {selAgency||"AllCare Mar IMO"} has{" "}
                <strong style={{color:"#a78bfa"}}>{fmt(kpis.tm)} active MA members</strong>{" "}
                {sel.length===1
                  ? <>in <strong style={{color:UHC_GOLD}}>{SNAME[sel[0]]||sel[0]}</strong></>
                  : sel.length===0
                    ? <>across <strong style={{color:UHC_GOLD}}>all {active.length} states</strong></>
                    : <>across <strong style={{color:UHC_GOLD}}>{active.length} states</strong></>
                }, managed by{" "}
                <strong style={{color:ENROLL}}>{kpis.ta} licensed agents</strong>.{" "}
                The total MA-eligible population{dashCmsLoaded.size>0?" (live CMS "+(oppData.filter(d=>d.isLive).reduce((mx,d)=>d.year>mx?d.year:mx,2024))+")" :""} is{" "}
                <strong style={{color:ELIGIBLE}}>{fmt(oppData.reduce((a,d)=>a+d.eligible,0))}</strong>,
                of which <strong style={{color:"#f97316"}}>{fmt(oppData.reduce((a,d)=>a+d.ffsGap,0))} are still in Traditional Medicare (FFS)</strong> -
                beneficiaries who are Medicare-eligible but NOT yet enrolled in any MA plan.
                {dashCmsLoaded.size>0?" This is real CMS data.":""} At a conservative 3% conversion rate with state lead access,
                that represents <strong style={{color:UHC_GOLD}}>{fmt(oppData.reduce((a,d)=>a+d.potential,0))} additional enrollments</strong> within reach.
              </p>
            </div>
          </div>
        )}

        {/* RETENTION TAB */}
        {tab==="retention"&&(
          <div style={{display:"flex",flexDirection:"column",gap:16}}>

            {/* Header + context */}
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <span style={{color:"#4ade80",fontSize:12}}>🟢 22 monthly snapshots  ·  Apr 2024 - Apr 2026  ·  {RETENTION_DATA.snapshots.length} data points</span>
              <span style={{color:"#334155",fontSize:11}}>Source: ACM BOB historical series  ·  MBI-based tracking</span>
            </div>

            {/* KPI Cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
              <div style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:11,marginBottom:4}}>🔄 Avg Monthly Retention</div>
                <div style={{color:"#4ade80",fontSize:28,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{retentionData.avgRet}%</div>
                <div style={{color:"#64748b",fontSize:10}}>Last period: {retentionData.lastRet}%</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:11,marginBottom:4}}>⚠ Total Disenrollment</div>
                <div style={{color:"#f97316",fontSize:28,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{retentionData.totalChurned.toLocaleString()}</div>
                <div style={{color:"#64748b",fontSize:10}}>Miembros perdidos</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:11,marginBottom:4}}>♻ Win-backs</div>
                <div style={{color:UHC_GOLD,fontSize:28,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{retentionData.totalWinback.toLocaleString()}</div>
                <div style={{color:"#64748b",fontSize:10}}>Left and came back</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:11,marginBottom:4}}>✨ New Members</div>
                <div style={{color:ENROLL,fontSize:28,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{retentionData.totalNew.toLocaleString()}</div>
                <div style={{color:"#64748b",fontSize:10}}>First-time enrollments</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"14px 16px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:11,marginBottom:4}}>👥 Current Active</div>
                <div style={{color:"#a78bfa",fontSize:28,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{retentionData.currentActive.toLocaleString()}</div>
                <div style={{color:"#64748b",fontSize:10}}>At latest snapshot</div>
              </div>
            </div>

            {/* Retention Rate Line Chart */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>🔄 Monthly Retention Rate Trend</h3>
              <p style={{color:"#475569",fontSize:12,margin:"0 0 12px"}}>
                % of previous month members still active. Higher is better. Dips indicate mass disenrollment events (OEP, AEP transitions, plan terminations).
              </p>
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={retentionData.rows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                  <XAxis dataKey="snap" tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                  <YAxis yAxisId="left" domain={[80,100]} tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}} label={{value:"Retention %",angle:-90,position:"insideLeft",fill:"#64748b",fontSize:11}}/>
                  <YAxis yAxisId="right" orientation="right" tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}} label={{value:"Members",angle:90,position:"insideRight",fill:"#64748b",fontSize:11}}/>
                  <Tooltip contentStyle={{background:"#020817",border:"1px solid #1e293b",borderRadius:8}} labelStyle={{color:UHC_GOLD}}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar yAxisId="right" dataKey="total" fill="#1e293b" name="Total Members" radius={[4,4,0,0]}/>
                  <Line yAxisId="left" type="monotone" dataKey="retRate" stroke="#4ade80" strokeWidth={3} dot={{fill:"#4ade80",r:4}} name="Retention %"/>
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Retained / New / Winback / Disenrollment stacked bars */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>📊 Monthly Member Flow - Retained vs Disenrollment vs New vs Win-backs</h3>
              <p style={{color:"#475569",fontSize:12,margin:"0 0 12px"}}>
                Breakdown of each month: green = retained, blue = new, gold = win-backs (came back), orange = disenrolled (lost).
              </p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={retentionData.rows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                  <XAxis dataKey="snap" tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                  <YAxis tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                  <Tooltip contentStyle={{background:"#020817",border:"1px solid #1e293b",borderRadius:8}} labelStyle={{color:UHC_GOLD}}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar dataKey="retained" stackId="a" fill="#4ade80" name="Retained" radius={[0,0,0,0]}/>
                  <Bar dataKey="new" stackId="a" fill={ENROLL} name="New"/>
                  <Bar dataKey="winback" stackId="a" fill={UHC_GOLD} name="Win-back"/>
                  <Bar dataKey="churned" stackId="b" fill="#f97316" name="Disenrollment" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Two column: Tenure + Agency Ranking */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:12}}>

              {/* Tenure Distribution */}
              <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
                <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>⏱ Member Tenure Distribution</h3>
                <p style={{color:"#475569",fontSize:12,margin:"0 0 12px"}}>How long current active members have been with us (based on policyEffectiveDate).</p>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={retentionData.tenureRows} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false}/>
                    <XAxis type="number" tick={{fill:"#94a3b8",fontSize:10}} axisLine={{stroke:"#1e293b"}}/>
                    <YAxis dataKey="bucket" type="category" tick={{fill:"#f1f5f9",fontSize:11,fontWeight:700}} axisLine={{stroke:"#1e293b"}} width={70}/>
                    <Tooltip contentStyle={{background:"#020817",border:"1px solid #1e293b",borderRadius:8}} labelStyle={{color:UHC_GOLD}}/>
                    <Bar dataKey="count" fill="#a78bfa" radius={[0,4,4,0]} name="Members"/>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Agency Ranking Table */}
              {retentionData.agencyRanking && retentionData.agencyRanking.length > 0 && (
                <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
                  <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>🏆 Agency Retention Ranking</h3>
                  <p style={{color:"#475569",fontSize:12,margin:"0 0 12px"}}>Avg monthly retention by agency. Sorted by current member count.</p>
                  <div style={{overflow:"auto",maxHeight:320}}>
                    <table style={{width:"100%",fontSize:12,color:"#f1f5f9",borderCollapse:"collapse"}}>
                      <thead style={{position:"sticky",top:0,background:"#0f172a"}}>
                        <tr style={{borderBottom:"1px solid #1e293b"}}>
                          <th style={{textAlign:"left",padding:"8px 4px",color:"#94a3b8",fontWeight:600}}>Agency</th>
                          <th style={{textAlign:"right",padding:"8px 4px",color:"#94a3b8",fontWeight:600}}>Members</th>
                          <th style={{textAlign:"right",padding:"8px 4px",color:"#94a3b8",fontWeight:600}}>Avg Ret%</th>
                          <th style={{textAlign:"right",padding:"8px 4px",color:"#94a3b8",fontWeight:600}}>Disenroll.</th>
                          <th style={{textAlign:"right",padding:"8px 4px",color:"#94a3b8",fontWeight:600}}>Win-b</th>
                        </tr>
                      </thead>
                      <tbody>
                        {retentionData.agencyRanking.map(function(r){
                          var color = r.avgRetRate >= 98 ? "#4ade80" : r.avgRetRate >= 95 ? UHC_GOLD : "#f97316";
                          return (
                            <tr key={r.agency} style={{borderBottom:"1px solid #0f172a"}}>
                              <td style={{padding:"6px 4px",fontWeight:600}}>{r.agency}</td>
                              <td style={{padding:"6px 4px",textAlign:"right",color:"#a78bfa"}}>{r.members.toLocaleString()}</td>
                              <td style={{padding:"6px 4px",textAlign:"right",color:color,fontWeight:700}}>{r.avgRetRate}%</td>
                              <td style={{padding:"6px 4px",textAlign:"right",color:"#f97316"}}>{r.churned}</td>
                              <td style={{padding:"6px 4px",textAlign:"right",color:UHC_GOLD}}>{r.winback}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Director message */}
            <div style={{background:"#0c1a0c",border:"1px solid #16a34a44",borderRadius:10,padding:16}}>
              <p style={{margin:0,color:"#86efac",fontSize:13,lineHeight:1.8}}>
                🔄 <strong>Retention Insight:</strong> {selAgency || "AllCare Mar IMO"} maintains an average monthly retention rate of{" "}
                <strong style={{color:"#4ade80"}}>{retentionData.avgRet}%</strong>, with{" "}
                <strong style={{color:"#f97316"}}>{retentionData.totalChurned.toLocaleString()} disenrolled</strong> and{" "}
                <strong style={{color:UHC_GOLD}}>{retentionData.totalWinback.toLocaleString()} win-backs</strong> across the tracked period.
                Win-backs represent members who previously disenrolled but returned - a strong indicator of brand loyalty and agent relationships.
                Monthly retention above 97% is considered excellent in Medicare Advantage (industry benchmark: 88-92%).
              </p>
            </div>
          </div>
        )}



        {/* ACTION PLAN TAB */}
        {tab==="actionplan"&&(()=>{
          // Data computation respecting filters (selAgency, sel)
          var snapLabels = RETENTION_DATA.snapshots;
          var lastSnap = snapLabels[snapLabels.length - 1];
          var prevSnap = snapLabels.length > 1 ? snapLabels[snapLabels.length - 2] : null;

          // Select dataset based on filters
          var selAgencyShort = selAgency || null;
          var stateFilter = sel.length > 0 ? sel : null;

          // Get current (latest) rows filtered
          var currentData;
          if (selAgencyShort) {
            currentData = RETENTION_DATA.byAgency.filter(function(r){ return r.agency === selAgencyShort; });
          } else if (stateFilter) {
            currentData = RETENTION_DATA.byState.filter(function(r){ return stateFilter.indexOf(r.state) !== -1; });
            // Aggregate by snap
            var bySnap = {};
            currentData.forEach(function(r){
              if (!bySnap[r.snap]) bySnap[r.snap] = {snap:r.snap, total:0, retained:0, "new":0, winback:0, churned:0};
              bySnap[r.snap].total += r.total;
              bySnap[r.snap].retained += r.retained;
              bySnap[r.snap]["new"] += r["new"];
              bySnap[r.snap].winback += r.winback;
              bySnap[r.snap].churned += r.churned;
            });
            currentData = Object.values(bySnap).map(function(r){
              var denom = r.retained + r.churned;
              r.retRate = denom > 0 ? +((r.retained / denom) * 100).toFixed(2) : null;
              return r;
            });
          } else {
            currentData = RETENTION_DATA.global;
          }

          currentData = currentData.slice().sort(function(a,b){ return a.snap < b.snap ? -1 : 1; });
          var latest = currentData[currentData.length - 1];
          var previous = currentData.length > 1 ? currentData[currentData.length - 2] : null;

          // Find agencies with negative delta (only when not filtered by one agency)
          var negativeAgencies = [];
          var topGrowthAgencies = [];
          var lowRetentionAgencies = [];
          if (!selAgencyShort) {
            var lastAgencyRows = RETENTION_DATA.byAgency.filter(function(r){ return r.snap === lastSnap; });
            var prevAgencyRows = RETENTION_DATA.byAgency.filter(function(r){ return r.snap === prevSnap; });
            var prevByName = {};
            prevAgencyRows.forEach(function(r){ prevByName[r.agency] = r; });

            lastAgencyRows.forEach(function(r){
              var prevR = prevByName[r.agency];
              if (!prevR) return;
              var delta = r.total - prevR.total;
              var gross = r["new"] + r.winback;
              // Only consider agencies with meaningful size
              if (r.total >= 50) {
                if (delta < 0) negativeAgencies.push({agency:r.agency, delta:delta, current:r.total, churned:r.churned, gross:gross});
                if (gross > 0) topGrowthAgencies.push({agency:r.agency, gross:gross, new:r["new"], winback:r.winback, delta:delta});
                if (r.retRate !== null && r.retRate < 99) lowRetentionAgencies.push({agency:r.agency, retRate:r.retRate, churned:r.churned, total:r.total});
              }
            });
            negativeAgencies.sort(function(a,b){ return a.delta - b.delta; });
            topGrowthAgencies.sort(function(a,b){ return b.gross - a.gross; });
            lowRetentionAgencies.sort(function(a,b){ return a.retRate - b.retRate; });
          }

          // Retention trend (last 4 weeks)
          var lastFour = currentData.slice(-4).filter(function(r){ return r.retRate !== null && r.retRate !== undefined; });
          var trendDirection = "stable";
          var trendText = "stable";
          if (lastFour.length >= 2) {
            var diff = lastFour[lastFour.length-1].retRate - lastFour[0].retRate;
            if (diff > 0.5) { trendDirection = "up"; trendText = "improving"; }
            else if (diff < -0.5) { trendDirection = "down"; trendText = "declining"; }
          }

          // Tenure risk (recent members)
          var tenureRows;
          if (selAgencyShort) {
            tenureRows = RETENTION_DATA.tenureByAgency.filter(function(r){ return r.agency === selAgencyShort; });
          } else if (stateFilter) {
            var tenMap = {};
            RETENTION_DATA.tenureByState.forEach(function(r){
              if (stateFilter.indexOf(r.state) === -1) return;
              tenMap[r.bucket] = (tenMap[r.bucket] || 0) + r.count;
            });
            tenureRows = Object.keys(tenMap).map(function(b){ return {bucket:b, count:tenMap[b]}; });
          } else {
            tenureRows = Object.keys(RETENTION_DATA.tenureGlobal).map(function(b){
              return {bucket:b, count:RETENTION_DATA.tenureGlobal[b]};
            });
          }
          var tenureTotal = tenureRows.reduce(function(a,r){ return a + r.count; }, 0);
          var recentCount = tenureRows.filter(function(r){ return r.bucket === "0-3 mo" || r.bucket === "3-6 mo"; })
                                       .reduce(function(a,r){ return a + r.count; }, 0);
          var recentPct = tenureTotal > 0 ? (recentCount / tenureTotal * 100).toFixed(1) : 0;
          var matureCount = tenureRows.filter(function(r){ return r.bucket === "1-2 yr" || r.bucket === "2-3 yr" || r.bucket === "3+ yr"; })
                                       .reduce(function(a,r){ return a + r.count; }, 0);
          var maturePct = tenureTotal > 0 ? (matureCount / tenureTotal * 100).toFixed(1) : 0;

          // Build findings array
          var findings = [];
          var recommendations = [];

          // Finding 1: overall retention
          if (latest && latest.retRate !== null && latest.retRate !== undefined) {
            if (latest.retRate >= 99) {
              findings.push({
                type:"good",
                title:"Excellent Retention",
                text:"Current weekly retention rate is "+latest.retRate+"%, well above MA industry benchmark (88-92%)."
              });
            } else if (latest.retRate >= 95) {
              findings.push({
                type:"ok",
                title:"Good Retention",
                text:"Current retention rate is "+latest.retRate+"%. Still above industry benchmark but monitor closely."
              });
            } else {
              findings.push({
                type:"bad",
                title:"Retention Below Target",
                text:"Current retention rate is "+latest.retRate+"%. This is concerning - investigate disenrollment causes immediately."
              });
              recommendations.push("Schedule 1-on-1 with top 3 agents in this scope to review disenrollment cases");
              recommendations.push("Review term reason codes to identify systemic issues");
            }
          }

          // Finding 2: trend
          findings.push({
            type: trendDirection === "up" ? "good" : trendDirection === "down" ? "bad" : "ok",
            title: "Retention Trend (last 4 weeks): " + trendText,
            text: lastFour.length >= 2
              ? "From "+lastFour[0].retRate+"% to "+lastFour[lastFour.length-1].retRate+"% over "+lastFour.length+" snapshots."
              : "Not enough data for trend analysis."
          });

          // Finding 3: agencies losing members
          if (negativeAgencies.length > 0) {
            var names = negativeAgencies.slice(0,3).map(function(a){ return a.agency+" ("+a.delta+")"; }).join(", ");
            findings.push({
              type:"bad",
              title:negativeAgencies.length+" Agencies Lost Members This Period",
              text:"Agencies with negative delta: "+names
            });
            recommendations.push("Review agent activity in "+negativeAgencies[0].agency+" - largest decline");
            recommendations.push("Investigate if disenrollment is concentrated in specific states or plans");
          }

          // Finding 4: top growth
          if (topGrowthAgencies.length > 0 && !selAgencyShort) {
            var topAg = topGrowthAgencies[0];
            findings.push({
              type:"good",
              title:"Top Growing Agency: "+topAg.agency,
              text:"Added "+topAg.gross+" policies this period ("+topAg.new+" new + "+topAg.winback+" win-backs). Net delta: "+(topAg.delta >= 0 ? "+" : "")+topAg.delta
            });
            recommendations.push("Document "+topAg.agency+"'s sales approach as best practice for other agencies");
          }

          // Finding 5: tenure risk
          if (parseFloat(recentPct) > 40) {
            findings.push({
              type:"ok",
              title:"High Proportion of New Members",
              text:recentPct+"% of current policies are <6 months old. These are at higher risk of disenrollment during AEP/OEP."
            });
            recommendations.push("Prioritize retention calls for members with <6 months tenure before next AEP");
            recommendations.push("Assign member advocacy program to new enrollees");
          } else if (parseFloat(maturePct) > 40) {
            findings.push({
              type:"good",
              title:"Mature, Loyal Member Base",
              text:maturePct+"% of policies have 1+ years tenure. Strong retention foundation."
            });
          }

          // Finding 6: low retention specific agencies
          if (lowRetentionAgencies.length > 0) {
            var lowAg = lowRetentionAgencies[0];
            findings.push({
              type:"ok",
              title:"Agencies Below 99% Retention",
              text:lowRetentionAgencies.length+" agencies below 99%. Lowest: "+lowAg.agency+" at "+lowAg.retRate+"%"
            });
            recommendations.push("Run retention workshop with "+lowAg.agency+" team");
          }

          // Finding 7: win-back opportunity
          if (latest && latest.winback > 0) {
            findings.push({
              type:"good",
              title:"Win-back Activity",
              text:latest.winback+" members returned this period. These represent strong brand loyalty and agent relationships."
            });
            recommendations.push("Interview "+Math.min(latest.winback,5)+" recent win-back clients to understand what made them return");
          }

          // Disenrollment reduction recommendation
          if (latest && latest.churned > 0) {
            var projectedAnnualChurn = Math.round(latest.churned * 52);
            recommendations.push("Current pace projects "+projectedAnnualChurn.toLocaleString()+" disenrollments annually - set retention targets");
          }

          // Data freshness
          recommendations.push("Next scheduled BOB refresh: every Tuesday - ensure timely upload to /New folder");

          var filterLabel = selAgencyShort ? selAgencyShort : (stateFilter ? stateFilter.join(", ") : "All Agencies, All States");

          return (
          <div style={{display:"flex",flexDirection:"column",gap:16}}>

            {/* Header */}
            <div style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:12,padding:18}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
                <div>
                  <h3 style={{margin:"0 0 4px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:16}}>🎯 Action Plan - Findings & Recommendations</h3>
                  <p style={{margin:0,color:"#64748b",fontSize:12}}>Auto-generated insights from BOB history  ·  Scope: <span style={{color:UHC_GOLD,fontWeight:700}}>{filterLabel}</span></p>
                </div>
                <div style={{fontSize:11,color:"#94a3b8"}}>As of {lastSnap}</div>
              </div>
            </div>

            {/* Key metrics snapshot */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10}}>
              <div style={{background:"#0f172a",borderRadius:10,padding:"12px 14px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:10,marginBottom:3}}>📊 CURRENT TOTAL</div>
                <div style={{color:"#a78bfa",fontSize:22,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{latest ? latest.total.toLocaleString() : "N/A"}</div>
                <div style={{color:"#64748b",fontSize:10}}>policies at {lastSnap}</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"12px 14px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:10,marginBottom:3}}>🔄 RETENTION RATE</div>
                <div style={{color: latest && latest.retRate >= 99 ? "#4ade80" : latest && latest.retRate >= 95 ? UHC_GOLD : "#f97316",fontSize:22,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{latest && latest.retRate ? latest.retRate + "%" : "N/A"}</div>
                <div style={{color:"#64748b",fontSize:10}}>vs previous period</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"12px 14px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:10,marginBottom:3}}>⚠ DISENROLLMENT</div>
                <div style={{color:"#f97316",fontSize:22,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{latest ? latest.churned : 0}</div>
                <div style={{color:"#64748b",fontSize:10}}>policies disenrolled</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"12px 14px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:10,marginBottom:3}}>✨ GROSS ADDS</div>
                <div style={{color:ENROLL,fontSize:22,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{latest ? (latest["new"] + latest.winback) : 0}</div>
                <div style={{color:"#64748b",fontSize:10}}>{latest ? latest["new"] : 0} new + {latest ? latest.winback : 0} wb</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:10,padding:"12px 14px",border:"1px solid #1e293b"}}>
                <div style={{color:"#475569",fontSize:10,marginBottom:3}}>📈 NET DELTA</div>
                <div style={{color: latest && previous && (latest.total - previous.total) >= 0 ? "#4ade80" : "#f97316",fontSize:22,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif"}}>{latest && previous ? ((latest.total - previous.total) >= 0 ? "+" : "") + (latest.total - previous.total) : "N/A"}</div>
                <div style={{color:"#64748b",fontSize:10}}>week over week</div>
              </div>
            </div>

            {/* Findings */}
            <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
              <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>🔍 Key Findings ({findings.length})</h3>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {findings.map(function(f, i){
                  var bg = f.type === "good" ? "#052e16" : f.type === "bad" ? "#3f1212" : "#1e1b00";
                  var border = f.type === "good" ? "#16a34a44" : f.type === "bad" ? "#dc262644" : "#ca8a0444";
                  var color = f.type === "good" ? "#4ade80" : f.type === "bad" ? "#f97316" : UHC_GOLD;
                  var icon = f.type === "good" ? "✓" : f.type === "bad" ? "⚠" : "◆";
                  return (
                    <div key={i} style={{background:bg,border:"1px solid "+border,borderRadius:8,padding:"12px 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                        <span style={{color:color,fontSize:14,fontWeight:700}}>{icon}</span>
                        <span style={{color:"#f1f5f9",fontSize:13,fontWeight:700}}>{f.title}</span>
                      </div>
                      <div style={{color:"#cbd5e1",fontSize:12,lineHeight:1.5,paddingLeft:22}}>{f.text}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div style={{background:"#0f172a",borderRadius:12,padding:18,border:"1px solid #1e293b"}}>
                <h3 style={{margin:"0 0 12px",fontFamily:"'Space Grotesk',sans-serif",color:"#f1f5f9",fontSize:15}}>💡 Recommended Actions ({recommendations.length})</h3>
                <ol style={{margin:0,paddingLeft:20,color:"#cbd5e1",fontSize:13,lineHeight:1.8}}>
                  {recommendations.map(function(r, i){
                    return <li key={i} style={{marginBottom:4}}>{r}</li>;
                  })}
                </ol>
              </div>
            )}

            {/* Definitions */}
            <div style={{background:"#0c1a2e",border:"1px solid #1e40af44",borderRadius:10,padding:16}}>
              <h3 style={{margin:"0 0 10px",fontFamily:"'Space Grotesk',sans-serif",color:"#93c5fd",fontSize:13}}>📖 Key Metric Definitions</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:10,fontSize:11,color:"#cbd5e1",lineHeight:1.6}}>
                <div><strong style={{color:"#4ade80"}}>Retained:</strong> Policies that were active in previous snapshot AND current snapshot</div>
                <div><strong style={{color:ENROLL}}>New:</strong> Policies appearing for the first time (never seen before)</div>
                <div><strong style={{color:UHC_GOLD}}>Win-back:</strong> Policies that existed, left, and returned</div>
                <div><strong style={{color:"#f97316"}}>Disenrollment:</strong> Policies that disappeared - cancelled, moved to competitor, deceased, lost eligibility, or plan terminated</div>
                <div><strong style={{color:"#a78bfa"}}>Delta:</strong> Net change = New + Win-backs - Disenrollment. Positive = growing, negative = losing net</div>
                <div><strong style={{color:"#4ade80"}}>Retention Rate:</strong> % of previous-snapshot policies that are still active. Industry benchmark: 88-92%</div>
              </div>
            </div>

          </div>
          );
        })()}


        {/* FOOTER */}
        <div style={{marginTop:22,padding:"12px 0",borderTop:"1px solid #0f172a",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
          <div style={{display:"flex",flexDirection:"column",gap:3}}>
            <span style={{color:"#94a3b8",fontSize:10}}>📊 BOB: ACM_BOB_12-15-26.xlsx  ·  20,788 active policies  ·  776 counties  ·  134 agents  ·  22 states</span>
            <span style={{color:"#94a3b8",fontSize:10}}>🟢 MA-Eligible: CMS Medicare Monthly Enrollment API  ·  data.cms.gov  ·  YEAR=2025 (fallback 2024)  ·  A_B_TOT_BENES  ·  ffsGap=A_B_TOT_BENES−MA_AND_OTH_BENES (REAL data)</span>
            <span style={{color:"#94a3b8",fontSize:10}}>⚠ Confidential & Proprietary - UnitedHealth Group. Do not distribute without permission.</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <img src={LOGO} alt="AllCare Mar" style={{height:28,width:"auto",objectFit:"contain",background:"#ffffff",borderRadius:6,padding:"2px 7px"}}/>
            <span style={{color:UHC_GOLD,fontSize:10,fontWeight:600}}>(c) 2026 AllCare Mar Insurance Advisors  ·  UHC IMO Partner</span>
          </div>
        </div>
      </div>
    </div>
  );
}
